import React, { useRef, useState, useEffect, useCallback } from "react";
import styled from "styled-components";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Card from "./Card";

export default React.memo(function MovieSlider({ data, title, loading }) {
  const listRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const updateArrows = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [data, updateArrows]);

  const scroll = (direction) => {
    const el = listRef.current;
    el.scrollBy({
      left: (direction === "left" ? -1 : 1) * el.clientWidth * 0.85,
      behavior: "smooth",
    });
  };

  return (
    <Row>
      <h2>{title}</h2>
      <div className="wrapper">
        {canLeft && (
          <button
            className="arrow left"
            aria-label="Scroll left"
            onClick={() => scroll("left")}
          >
            <FiChevronLeft />
          </button>
        )}

        <div className="slider" ref={listRef} onScroll={updateArrows}>
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div className="skeleton" key={i} />
              ))
            : data.map((movie) => <Card movieData={movie} key={movie.id} />)}
        </div>

        {canRight && (
          <button
            className="arrow right"
            aria-label="Scroll right"
            onClick={() => scroll("right")}
          >
            <FiChevronRight />
          </button>
        )}
      </div>
    </Row>
  );
});

const Row = styled.section`
  position: relative;

  h2 {
    padding: 0 var(--page-x);
    font-size: clamp(1.05rem, 1.6vw, 1.4rem);
    font-weight: 700;
    letter-spacing: -0.01em;
    color: #e5e5e5;
  }

  .wrapper {
    position: relative;

    &:hover .arrow {
      opacity: 1;
    }
  }

  .slider {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scroll-padding: 0 var(--page-x);
    /* vertical room so hovered cards can grow without clipping */
    padding: 1.75rem var(--page-x) 9.5rem;
    margin: -0.75rem 0 -8.5rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .skeleton {
    flex: 0 0 auto;
    width: clamp(12rem, 18vw, 17rem);
    aspect-ratio: 16 / 9;
    border-radius: 0.4rem;
    background: linear-gradient(90deg, #1c1c24 0%, #26262f 50%, #1c1c24 100%);
    background-size: 200% 100%;
    animation: shimmer 1.4s linear infinite;
  }

  .arrow {
    position: absolute;
    top: 1rem;
    bottom: 1rem;
    height: calc(100% - 2rem);
    z-index: 20;
    width: var(--page-x);
    min-width: 2.5rem;
    display: grid;
    place-items: center;
    border: none;
    color: #fff;
    font-size: 2rem;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.2s ease, font-size 0.15s ease;

    &:hover {
      font-size: 2.5rem;
    }
  }
  .left {
    left: 0;
    background: linear-gradient(to right, rgba(11, 11, 15, 0.95), transparent);
  }
  .right {
    right: 0;
    background: linear-gradient(to left, rgba(11, 11, 15, 0.95), transparent);
  }

  @keyframes shimmer {
    from {
      background-position: 200% 0;
    }
    to {
      background-position: -200% 0;
    }
  }

  @media (hover: none) {
    .arrow {
      display: none;
    }
  }
`;
