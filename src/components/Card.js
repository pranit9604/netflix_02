import React from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { FaPlay } from "react-icons/fa";
import { AiOutlinePlus } from "react-icons/ai";
import { RiThumbUpLine } from "react-icons/ri";
import { BiChevronDown } from "react-icons/bi";

export default React.memo(function Card({ movieData }) {
  const navigate = useNavigate();
  const play = () => navigate("/player");

  return (
    <CardContainer>
      <div className="thumb" onClick={play}>
        <img
          src={`https://image.tmdb.org/t/p/w500${movieData.image}`}
          alt={movieData.name}
          loading="lazy"
        />
        <span className="title">{movieData.name}</span>
      </div>

      <div className="details">
        <div className="icons">
          <button className="primary" title="Play" onClick={play}>
            <FaPlay />
          </button>
          <button title="Add to My List">
            <AiOutlinePlus />
          </button>
          <button title="Like">
            <RiThumbUpLine />
          </button>
          <button className="more" title="More info">
            <BiChevronDown />
          </button>
        </div>
        <div className="meta">
          {movieData.rating > 0 && (
            <span className="match">{Math.round(movieData.rating * 10)}% Match</span>
          )}
          {movieData.year && <span>{movieData.year}</span>}
        </div>
        {movieData.genres.length > 0 && (
          <ul className="genres">
            {movieData.genres.map((genre) => (
              <li key={genre}>{genre}</li>
            ))}
          </ul>
        )}
      </div>
    </CardContainer>
  );
});

const CardContainer = styled.div`
  flex: 0 0 auto;
  width: clamp(12rem, 18vw, 17rem);
  position: relative;
  scroll-snap-align: start;
  border-radius: 0.4rem;
  background: var(--surface);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  transform-origin: center bottom;

  .thumb {
    position: relative;
    aspect-ratio: 16 / 9;
    border-radius: 0.4rem;
    overflow: hidden;
    cursor: pointer;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    &::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent 55%);
    }

    .title {
      position: absolute;
      left: 0.75rem;
      right: 0.75rem;
      bottom: 0.6rem;
      z-index: 1;
      font-size: 0.9rem;
      font-weight: 700;
      line-height: 1.2;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  /* Hidden until hover; overlays the row below so the row height stays put */
  .details {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    margin-top: -0.4rem;
    padding: 0.9rem 0.75rem 0.8rem;
    background: var(--surface);
    border-radius: 0 0 0.4rem 0.4rem;
    box-shadow: 0 14px 28px rgba(0, 0, 0, 0.6);
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease;
  }

  .icons {
    display: flex;
    gap: 0.4rem;

    button {
      width: 2rem;
      height: 2rem;
      display: grid;
      place-items: center;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.5);
      background: rgba(42, 42, 42, 0.6);
      color: #fff;
      font-size: 0.95rem;
      cursor: pointer;
      transition: border-color 0.2s ease;

      &:hover {
        border-color: #fff;
      }
    }
    .primary {
      background: #fff;
      border-color: #fff;
      color: #000;
      font-size: 0.75rem;
      padding-left: 2px;
    }
    .more {
      margin-left: auto;
      font-size: 1.3rem;
    }
  }

  .meta {
    display: flex;
    gap: 0.6rem;
    font-size: 0.8rem;
    color: #d4d4d8;
    .match {
      color: #46d369;
      font-weight: 700;
    }
  }

  .genres {
    display: flex;
    flex-wrap: wrap;
    list-style: none;
    font-size: 0.78rem;
    color: #e4e4e7;

    li + li::before {
      content: "•";
      margin: 0 0.4rem;
      color: #71717a;
    }
  }

  @media (hover: hover) {
    &:hover {
      z-index: 10;
      transform: scale(1.12) translateY(-6%);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);

      .thumb {
        border-radius: 0.4rem 0.4rem 0 0;
      }
      .details {
        opacity: 1;
        visibility: visible;
      }
    }
  }
`;
