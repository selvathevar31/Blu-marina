import EnquiryForm from '@/components/common/EnquiryForm';
import { PROJECT_INFO } from '@/data/project';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  const { contact } = PROJECT_INFO;

  return (
    <section id="contactUs" className={styles.contactSection}>
      <div className="bmContainer">
        <h2 className="title">
          <span>{contact.eyebrow}</span>
          {contact.title}
        </h2>

        <div className={styles.contactRow}>
          <div className={styles.infoCol}>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <div className={styles.iconWrap} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M12 21s-6-5.686-6-11a6 6 0 1 1 12 0c0 5.314-6 11-6 11Z" />
                    <circle cx="12" cy="10" r="2.2" />
                  </svg>
                </div>
                <div>
                  <h6>Corporate Office</h6>
                  <p>{contact.officeAddress}</p>
                </div>
              </li>

              <li className={styles.contactItem}>
                <div className={styles.iconWrap} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M12 21s-6-5.686-6-11a6 6 0 1 1 12 0c0 5.314-6 11-6 11Z" />
                    <circle cx="12" cy="10" r="2.2" />
                  </svg>
                </div>
                <div>
                  <h6>Site Address</h6>
                  <p>{contact.siteAddress}</p>
                </div>
              </li>

              <li className={styles.contactItem}>
                <div className={styles.iconWrap} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                  </svg>
                </div>
                <div>
                  <h6>Mobile</h6>
                  <p>{contact.phone}</p>
                </div>
              </li>

              <li className={styles.contactItem}>
                <div className={styles.iconWrap} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <rect x="3" y="5" width="18" height="14" rx="1.5" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </div>
                <div>
                  <h6>Email</h6>
                  <p>{contact.email}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className={styles.formCol}>
            <EnquiryForm source="Contact Form" submitLabel="Submit" />
          </div>
        </div>
      </div>
    </section>
  );
}
