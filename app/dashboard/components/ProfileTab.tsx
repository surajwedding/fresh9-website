import { mockCustomer } from "@/lib/mockData";
import styles from "../dashboard.module.css";

export default function ProfileTab() {
  const { initials, name, phone, address, deliveryTime, whatsapp, memberSince } = mockCustomer;

  return (
    <div className={styles.card}>
      <div className={styles.profileHeader}>
        <div className={styles.avatar}>{initials}</div>
        <div>
          <p className={styles.rowMain}>{name}</p>
          <p className={styles.rowSub}>{phone}</p>
        </div>
      </div>
      <div className={styles.profileDetails}>
        <div className={styles.profileRow}>
          <span className={styles.rowSub}>📍 Address</span>
          <span className={styles.rowMain}>{address}</span>
        </div>
        <div className={styles.profileRow}>
          <span className={styles.rowSub}>⏰ Delivery time</span>
          <span className={styles.rowMain}>{deliveryTime}</span>
        </div>
        <div className={styles.profileRow}>
          <span className={styles.rowSub}>💬 WhatsApp</span>
          <span className={`${styles.rowMain} ${styles.green}`}>{whatsapp}</span>
        </div>
        <div className={styles.profileRow}>
          <span className={styles.rowSub}>📅 Member since</span>
          <span className={styles.rowMain}>{memberSince}</span>
        </div>
      </div>
    </div>
  );
}

