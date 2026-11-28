import React, { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaPlay } from "react-icons/fa";
import { FiInfo } from "react-icons/fi";

import TopNav from "../components/TopNav";
import { fetchMovies, getGenres } from "../store";
import SliderContainer from "../components/SliderContainer";

const FALLBACK_HERO =
  "https://res.cloudinary.com/ehizeex-shop/image/upload/v1668267540/NetflixApp/avengers-age-of-ultron-team-together-poster-wallpaper-1600x600-92751_84_qvwbif.jpg";

const Netflix = ({ type = "all" }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const movies = useSelector((state) => state.netflix.movies);
  const generesLoaded = useSelector((state) => state.netflix.generesLoaded);

  useEffect(() => {
    if (!generesLoaded) dispatch(getGenres());
  }, [dispatch, generesLoaded]);

  useEffect(() => {
    if (generesLoaded) dispatch(fetchMovies({ type }));
  }, [dispatch, generesLoaded, type]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Feature one of the top trending titles in the hero
  const featured = useMemo(() => {
    const withOverview = movies.slice(0, 10).filter((m) => m.overview);
    if (!withOverview.length) return null;
    return withOverview[Math.floor(Math.random() * withOverview.length)];
  }, [movies]);

  const heroImage = featured
    ? `https://image.tmdb.org/t/p/original${featured.image}`
    : FALLBACK_HERO;

  return (
    <Page>
      <TopNav isScrolled={isScrolled} />

      <Hero>
        <img className="backdrop" src={heroImage} alt="" />
        <div className="shade-left" />
        <div className="shade-bottom" />

        <div className="content">
          {featured ? (
            <>
              <span className="badge">#1 Trending this week</span>
              <h1>{featured.name}</h1>
              <div className="meta">
                {featured.rating > 0 && (
                  <span className="match">
                    {Math.round(featured.rating * 10)}% Match
                  </span>
                )}
                {featured.year && <span>{featured.year}</span>}
                {featured.genres.map((g) => (
                  <span key={g} className="genre">
                    {g}
                  </span>
                ))}
              </div>
              <p>{featured.overview}</p>
            </>
          ) : (
            <div className="hero-skeleton">
              <div />
              <div />
              <div />
            </div>
          )}

          <div className="buttons">
            <button onClick={() => navigate("/player")} className="playBtn">
              <FaPlay /> Play
            </button>
            <button className="moreBtn">
              <FiInfo /> More Info
            </button>
          </div>
        </div>
      </Hero>

      <SliderContainer movies={movies} />
    </Page>
  );
};

const Page = styled.div`
  min-height: 100vh;
  padding-bottom: 4rem;
`;

const Hero = styled.section`
  position: relative;
  /* Grows with its content so long titles never slide under the nav */
  min-height: max(32rem, min(88vh, 56vw + 10rem));
  display: flex;
  align-items: flex-end;
  /* top: room for the nav; bottom: room for the first row that overlaps the hero */
  padding: 6.5rem var(--page-x) 9rem;
  overflow: hidden;

  .backdrop {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 20%;
    animation: fadeIn 0.8s ease;
  }

  .shade-left {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      77deg,
      rgba(0, 0, 0, 0.85) 0%,
      rgba(0, 0, 0, 0.45) 40%,
      transparent 75%
    );
  }

  .shade-bottom {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 40%;
    background: linear-gradient(to top, var(--bg) 5%, transparent);
  }

  .content {
    position: relative;
    z-index: 1;
    max-width: min(40rem, 100%);
    display: flex;
    flex-direction: column;
    gap: 1rem;
    animation: rise 0.7s ease;
  }

  .badge {
    align-self: flex-start;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #fff;
    background: var(--accent);
    padding: 0.3rem 0.6rem;
    border-radius: 0.25rem;
  }

  h1 {
    font-size: clamp(2rem, min(4.5vw, 7vh), 4rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.02em;
    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
    font-size: 0.95rem;
    color: #e4e4e7;

    .match {
      color: #46d369;
      font-weight: 700;
    }
    .genre {
      padding: 0.15rem 0.55rem;
      border: 1px solid rgba(255, 255, 255, 0.35);
      border-radius: 0.25rem;
      font-size: 0.8rem;
    }
  }

  p {
    font-size: clamp(0.95rem, 1.3vw, 1.1rem);
    line-height: 1.55;
    color: #e4e4e7;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.6);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .buttons {
    display: flex;
    gap: 0.75rem;
    margin-top: 0.5rem;

    button {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.75rem 1.6rem;
      font-size: 1.05rem;
      font-weight: 700;
      border: none;
      border-radius: 0.35rem;
      cursor: pointer;
      transition: transform 0.15s ease, background-color 0.2s ease;

      &:active {
        transform: scale(0.97);
      }
      svg {
        font-size: 1.15rem;
      }
    }

    .playBtn {
      background: #fff;
      color: #000;
      &:hover {
        background: rgba(255, 255, 255, 0.8);
      }
    }

    .moreBtn {
      background: rgba(109, 109, 110, 0.7);
      color: #fff;
      &:hover {
        background: rgba(109, 109, 110, 0.5);
      }
    }
  }

  .hero-skeleton {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    div {
      height: 1.1rem;
      width: 28rem;
      max-width: 80vw;
      border-radius: 0.3rem;
      background: rgba(255, 255, 255, 0.12);
      animation: pulse 1.4s ease-in-out infinite;
    }
    div:first-child {
      height: 3.5rem;
      width: 22rem;
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(16px);
    }
  }
  @keyframes pulse {
    50% {
      opacity: 0.45;
    }
  }

  @media (max-height: 720px) {
    p {
      -webkit-line-clamp: 2;
    }
  }

  @media (max-width: 600px) {
    padding-bottom: 8rem;
    .buttons button {
      padding: 0.6rem 1.1rem;
      font-size: 0.95rem;
    }
  }
`;

export default Netflix;
