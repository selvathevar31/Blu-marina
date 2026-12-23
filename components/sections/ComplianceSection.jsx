import { PROJECT_INFO } from '@/data/project';
import styles from './ComplianceSection.module.css';

export default function ComplianceSection() {
  const { compliance } = PROJECT_INFO;

  return (
    <section id="compliance" className={styles.complianceSection}>
      <div className="bmContainer">
        <div className={styles.row}>
          <div className={styles.textCol}>
            <h2 className="title">{compliance.title}</h2>
            <p className={styles.regText}>
              {compliance.registrationText}
              <a
                href={compliance.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.portalLink}
              >
                {compliance.portalLabel}
              </a>
            </p>
          </div>

          <div className={styles.qrCol}>
            <div className={styles.qrGrid}>
              {Array.from({ length: compliance.qrCount }).map((_, idx) => (
                <div key={idx} className={styles.qrSlot} aria-label="MahaRERA QR Placeholder">
                  <span>MahaRERA QR {idx + 1}</span>
                  <small>Pending Verification</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
