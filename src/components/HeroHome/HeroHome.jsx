import React from "react";
import { useState, useEffect } from "react";
import styles from "./HeroHome.module.css";
import { IoIosAdd } from "react-icons/io";
import homePhoto from "../../../public/assets/images/Image Container.png";
import items from "../../Data/HomeData";
function HeroHome() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);
  useEffect(() => {
    const interval1 = setInterval(() => {
      setCount1((prev) => (prev < 7000 ? prev + 1 : prev));
    }, 100);

    const interval2 = setInterval(() => {
      setCount2((prev) => (prev < 37 ? prev + 1 : prev));
    }, 100);

    const interval3 = setInterval(() => {
      setCount3((prev) => (prev < 15 ? prev + 1 : prev));
    }, 100);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
      clearInterval(interval3);
    };
  }, []);
  return (
    <div className={styles.HeroHome}>
      <div className={styles.HomePhoto}>
        <img className={styles.Photo} src={homePhoto} alt="Home Page" />
      </div>
      <div className={styles.HomeContent}>
        <div className={styles.HelloText}>
          Welcome to Little Learners Academy
        </div>
        <div className={styles.TitleHome}>
          Where Young Minds Blossom and{" "}
          <span className={styles.TitleSpan}>Dreams Take Flight</span>
        </div>
        <div className={styles.DescriptionHome}>
          Our kinder garden school provides a nurturing and stimulating
          environment, fostering a love for learning that lasts a lifetime. Join
          us as we embark on an exciting educational journey together!
        </div>
        <div className={styles.HomeBox}>
          {items?.map((item, index) => {
            return (
              <div className={styles.BoxItem} key={index}>
                <div className={styles.ItemNum}>
                  <span>
                    <IoIosAdd />
                  </span>
                  {index === 0
                  ? count1
                  : index === 1
                  ? count2
                  : index === 2
                  ? count3
                  : ""}
                </div>
                <div className={styles.ItemText}>{item.type}</div>
                <div className={styles.Line}></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default HeroHome;
