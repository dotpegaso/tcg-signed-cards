"use client";

import Image from "next/image";
import styles from "./page.module.css";
import { useFetchData } from "./useFetchData";

type Card = {
  id: number;
  blueprint_id: number;
  cardname_en: string;
  properties_hash: {
    collector_number: string;
  };
};

export default function Home() {
  const { data, error, loading } = useFetchData();

  function handleClick(card_id: number) {
    window.open(`https://www.cardtrader.com/en/cards/${card_id}`, "_blank");
  }

  function getImageUrl(collectorNumber: string) {
    const normalizedNumber =
      collectorNumber.length >= 7
        ? collectorNumber.slice(0, 6)
        : collectorNumber;

    return `https://content.fabrary.net/cards/${normalizedNumber}.webp`;
  }

  return (
    <div className={styles.page}>
      {loading && (
        <div className={styles.loading}>
          <p>Buscando cartas assinadas, aguarde...</p>
          <span className={styles.loader}></span>
        </div>
      )}
      {data &&
        data.map((card: Card) => (
          <div
            key={card.id}
            className={styles.card}
            onClick={() => handleClick(card.blueprint_id)}
          >
            <Image
              alt={`Flesh and Blood ${card.cardname_en} card`}
              width={161}
              height={225}
              quality={50}
              loading="eager"
              src={getImageUrl(card.properties_hash.collector_number)}
            />
          </div>
        ))}
    </div>
  );
}
