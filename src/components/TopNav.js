import React from "react";
import styled from "styled-components";
import { NavLink, Link } from "react-router-dom";
import { FiSearch, FiBell } from "react-icons/fi";

const navlinks = [
  { name: "Home", link: "/" },
  { name: "TV Shows", link: "/tv" },
  { name: "Movies", link: "/movie" },
];

const TopNav = ({ isScrolled }) => {
  return (
    <NavContainer className={isScrolled ? "scrolled" : ""}>
      <div className="leftSide">
        <Link to="/" className="logo">
          <img
            src="https://res.cloudinary.com/ehizeex-shop/image/upload/v1668265433/NetflixApp/2560px-Netflix_2015_logo.svg_rbicwl_knwp6f.png"
            alt="Netflix"
          />
        </Link>
        <ul className="links">
          {navlinks.map(({ name, link }) => (
            <li key={name}>
              <NavLink to={link} end>
                {name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="rightSide">
        <button aria-label="Search">
          <FiSearch />
        </button>
        <button aria-label="Notifications">
          <FiBell />
        </button>
        <div className="avatar" aria-hidden="true" />
      </div>
    </NavContainer>
  );
};

const NavContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: 4.25rem;
  padding: 0 var(--page-x);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.75), transparent);
  transition: background-color 0.3s ease, box-shadow 0.3s ease;

  &.scrolled {
    background-color: rgba(11, 11, 15, 0.92);
    backdrop-filter: blur(10px);
    box-shadow: 0 1px 0 rgba(255, 255, 255, 0.06);
  }

  .leftSide {
    display: flex;
    align-items: center;
    gap: 2.5rem;
  }

  .logo img {
    display: block;
    height: 1.75rem;
    width: auto;
  }

  .links {
    display: flex;
    list-style: none;
    gap: 1.5rem;

    a {
      color: #d4d4d8;
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      white-space: nowrap;
      transition: color 0.2s ease;

      &:hover {
        color: #fff;
      }
      &.active {
        color: #fff;
        font-weight: 700;
      }
    }
  }

  .rightSide {
    display: flex;
    align-items: center;
    gap: 1.1rem;

    button {
      display: grid;
      place-items: center;
      background: none;
      border: none;
      color: #fff;
      font-size: 1.25rem;
      cursor: pointer;
      opacity: 0.9;
      transition: opacity 0.2s ease;

      &:hover {
        opacity: 1;
      }
    }

    .avatar {
      width: 2rem;
      height: 2rem;
      border-radius: 0.35rem;
      background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    }
  }

  @media (max-width: 700px) {
    .leftSide {
      gap: 1.25rem;
    }
    .links {
      gap: 1rem;
      a {
        font-size: 0.8rem;
      }
    }
    .rightSide button {
      display: none;
    }
  }
`;

export default TopNav;
