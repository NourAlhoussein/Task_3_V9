import React, { useState, useEffect } from "react";
import styles from "./TestMonialsSection.module.css";
import TestmonialComponent from "../TestmonialComponent/TestmonialComponent";
import { FaArrowRight } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa6";
import testmonials from "../../Data/TestmonialsData";
function TestmonialsSection() {
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [page, setPage] = useState(0);

  const start = page * itemsPerPage;
  const end = start + itemsPerPage;
  const currentItems = testmonials.slice(start, end);
  const totalPages = Math.ceil(testmonials.length / itemsPerPage);

  useEffect(() => {
    function changeItemPerPage() {
      if (window.innerWidth < 640) {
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
    <div className={styles.cardsDiv}>
      {currentItems.map((testmonial, index) => {
        return (
          <TestmonialComponent
            testmonial={testmonial}
            key={index}
            index={index}
          />
        );
      })}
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
  );
}
export default TestmonialsSection;
