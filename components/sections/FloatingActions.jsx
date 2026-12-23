'use client';

import AssetSlot from '@/components/common/AssetSlot';
import EnquiryForm from '@/components/common/EnquiryForm';
import ModalDialog from '@/components/common/ModalDialog';
import { ASSET_SLOTS, SUPPLIED_ASSETS } from '@/data/assets';
import styles from './FloatingActions.module.css';

function DownloadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
      <path d="M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32V274.7l-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7V32zM64 352c-35.3 0-64 28.7-64 64v32c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V416c0-35.3-28.7-64-64-64H346.5l-45.3 45.3c-25 25-65.5 25-90.5 0L165.5 352H64z" />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
      <path d="M471.6 21.7c-21.9-21.9-57.3-21.9-79.2 0L362.3 51.7l97.9 97.9 30.1-30.1c21.9-21.9 21.9-57.3 0-79.2L471.6 21.7zM362.2 96.2 88.1 370.3c-8.4 8.4-14.4 18.9-17.4 30.4L45.1 502c-1.9 7.4 .2 15.3 5.7 20.7s13.2 7.6 20.7 5.7L173 502.9c11.5-3 22-9 30.4-17.4L477.5 211.4l-97.9-97.9-17.4-17.3z" />
    </svg>
  );
}

export default function FloatingActions({
  activeModal, // 'enquiry' | 'brochure' | null
  modalSource,
  previewItem,
  onOpenEnquiry,
  onOpenBrochure,
  onCloseModal,
  onClosePreview,
}) {
  return (
    <>
      {/* Desktop Fixed Bottom Corner CTAs */}
      <button
        type="button"
        className={styles.btnDwnld}
        onClick={onOpenBrochure}
      >
        <DownloadIcon />
        Download Brochure
      </button>

      <button
        type="button"
        className={styles.btnEnq}
        onClick={() => onOpenEnquiry?.('Floating Enquire Now')}
      >
        <PenIcon />
        Enquire Now
      </button>

      {/* Mobile / Tablet Fixed Bottom Bar */}
      <div className={styles.fixedDiv} role="region" aria-label="Quick Actions">
        <div className={styles.mobileBarGrid}>
          <div className={styles.divLine}>
            <button type="button" onClick={() => onOpenEnquiry?.('Mobile Sticky Interested')}>
              <PenIcon />
              I am Interested
            </button>
          </div>
          <div>
            <button type="button" onClick={onOpenBrochure}>
              <DownloadIcon />
              Download Brochure
            </button>
          </div>
        </div>
      </div>

      {/* #getInTouch Modal */}
      <ModalDialog
        open={activeModal === 'enquiry'}
        onClose={onCloseModal}
        ariaLabel="Register Your Interest"
        maxWidthVariant="split"
      >
        <div className={styles.splitModal}>
          <div className={styles.modalImgCol}>
            <AssetSlot
              src={SUPPLIED_ASSETS.projectPrimaryVisual.src}
              alt={SUPPLIED_ASSETS.projectPrimaryVisual.alt}
              objectFit="cover"
            />
          </div>
          <div className={styles.modalFormCol}>
            <div className={styles.modalFormWrp}>
              <h2 className={`title ${styles.modalTitle}`}>
                <span>Get In Touch</span>
                Register Your Interest
              </h2>
              <EnquiryForm
                source={modalSource || 'Popup Form'}
                submitLabel="Submit"
                dense
              />
            </div>
          </div>
        </div>
      </ModalDialog>

      {/* #getdownload Modal */}
      <ModalDialog
        open={activeModal === 'brochure'}
        onClose={onCloseModal}
        ariaLabel="Download Brochure"
        maxWidthVariant="narrow"
      >
        <div className={styles.modalFormWrp}>
          <h2 className={`title ${styles.modalTitle}`}>Download Brochure</h2>
          {!ASSET_SLOTS.brochure.href && (
            <p className={styles.brochureNote}>
              Note: {ASSET_SLOTS.brochure.label}. Submit your details below to request the official brochure once released.
            </p>
          )}
          <EnquiryForm source="Brochure Form" submitLabel="Submit" dense />
        </div>
      </ModalDialog>

      {/* Media Lightbox Modal */}
      <ModalDialog
        open={Boolean(previewItem)}
        onClose={onClosePreview}
        ariaLabel={previewItem?.title || 'Project Preview'}
        maxWidthVariant="lightbox"
      >
        {previewItem && (
          <div className={styles.lightboxBody}>
            <div className={styles.lightboxMedia}>
              <AssetSlot
                src={previewItem.src}
                alt={previewItem.title}
                placeholderLabel={previewItem.placeholderLabel}
                objectFit="contain"
              />
            </div>
            <div className={styles.lightboxCaption}>
              {previewItem.caption || previewItem.title}
            </div>
          </div>
        )}
      </ModalDialog>
    </>
  );
}
