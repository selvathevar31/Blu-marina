import { NextResponse } from 'next/server';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validatePayload(body) {
  const errors = {};

  const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const rawMobile = typeof body?.mobile === 'string' ? body.mobile.trim() : '';
  const normalizedMobile = rawMobile.replace(/[\s()-]/g, '');
  const consent = body?.consent === true;
  const source = typeof body?.source === 'string' ? body.source.trim().slice(0, 64) : 'enquiry-form';

  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = 'Please enter your full name (2–120 characters).';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = normalizedMobile.replace(/^\+/, '');
  if (!/^\d{10,15}$/.test(digitsOnly)) {
    errors.mobile = 'Please enter a valid 10-to-15 digit mobile number.';
  }

  if (!consent) {
    errors.consent = 'Please confirm consent to proceed with your enquiry.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      fullName,
      email,
      mobile: normalizedMobile,
      consent,
      source,
      project: 'Blu Marina',
      developer: 'Madhav Constructions',
      submittedAt: new Date().toISOString(),
    },
  };
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    configured: Boolean(process.env.ENQUIRY_WEBHOOK_URL),
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const validation = validatePayload(body);
  if (!validation.isValid) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please review the highlighted fields.',
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          'Enquiry backend endpoint is not configured yet (ENQUIRY_WEBHOOK_URL). No enquiry was recorded.',
      },
      { status: 503 }
    );
  }

  try {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (process.env.ENQUIRY_WEBHOOK_AUTH_HEADER?.trim()) {
      headers.Authorization = process.env.ENQUIRY_WEBHOOK_AUTH_HEADER.trim();
    }

    const upstreamRes = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(validation.data),
      cache: 'no-store',
    });

    if (!upstreamRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message: `Upstream enquiry endpoint returned status ${upstreamRes.status}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        message: 'Thank you. Your enquiry has been submitted.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        message: 'Unable to reach the configured enquiry backend. Please try again later.',
      },
      { status: 502 }
    );
  }
}
