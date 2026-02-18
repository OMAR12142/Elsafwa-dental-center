import Image from "next/image";
import styles from "./BeforeAfterSlider.module.css";

export default function BeforeAfterCard({ data, onImageClick }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper} onClick={onImageClick}>
        <Image
          src={data.image}
          alt={data.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={styles.image}
          loading="lazy"
          style={{
            objectFit: "contain",
            width: "100%",
            height: "100%",
          }}
        />
        <span className={styles.category}>{data.category}</span>
      </div>
      <h3 className={styles.cardTitle}>{data.title}</h3>
    </div>
  );
}
