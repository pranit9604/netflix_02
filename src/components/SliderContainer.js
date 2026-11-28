import React from "react";
import styled from "styled-components";
import MovieSlider from "./MovieSlider";

const rows = [
  "Trending Now",
  "Only On Netflix",
  "Popular On Netflix",
  "New Releases",
  "Critically Acclaimed",
  "Binge-Worthy Picks",
  "Action & Adventure",
];

const SliderContainer = ({ movies }) => {
  const loading = movies.length === 0;

  return (
    <SliderWrapper>
      {rows.map((title, i) => {
        const data = movies.slice(i * 10, i * 10 + 10);
        if (!loading && data.length === 0) return null;
        return (
          <MovieSlider key={title} data={data} title={title} loading={loading} />
        );
      })}
    </SliderWrapper>
  );
};

const SliderWrapper = styled.div`
  position: relative;
  margin-top: -6rem;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export default SliderContainer;
