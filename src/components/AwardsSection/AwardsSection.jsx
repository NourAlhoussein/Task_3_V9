import { useState, useEffect } from "react";
import styles from "./AwardsSection.module.css";
import awards from "../../Data/Awards";
import AwardComponent from "../AwardComponent/AwardComponent";
import { FaArrowRight } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa6";
function AwardsSection() {
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [page, setPage] = useState(0);

  const start = page * itemsPerPage;
  const end = page + itemsPerPage;
  const currentItems = awards.slice(start, end);
  const totalPages = Math.ceil(awards.length / itemsPerPage);

  useEffect(() => {
    function changeItemPerPage() {
      if (window.innerWidth < 641) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    }
    changeItemPerPage();
    window.addEventListener("resize", changeItemPerPage);
    return () => window.removeEventListener("resize", changeItemPerPage);
  }, []);

  return (
    <div className={styles.awardsSection}>
      <div className={styles.sliderStyle}>
        {currentItems.map((award, index) => {
          return <AwardComponent award={award} key={index} />;
        })}
      </div>
      <div className={styles.arrowsDiv}>
        <div className={styles.part1}>{awards.length} More Awards</div>
        <div className={styles.part2}>
          <button
            className={styles.leftArrowDiv}
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            <FaArrowLeft />
          </button>
          <button
            className={styles.rightArrowDiv}
            disabled={page === totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
          >
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

export default AwardsSection;
