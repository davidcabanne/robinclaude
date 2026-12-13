import { useRouter } from "next/router";
import Link from "next/link";
import styled from "styled-components";
import * as _var from "../../styles/variables";

const Nav = styled.nav`
  & ul {
    display: flex;
    gap: ${_var.marginM};
  }
  & li {
    transition: opacity 150ms ${_var.cubicBezier};

    &:hover {
      opacity: 0.5;
    }

    & a {
      color: inherit;
      text-decoration: none;

      &.active {
        text-decoration: underline;
      }
    }
  }

  @media ${_var.device.tablet_max} {
    display: none;
  }
`;

export default function Navigation() {
  const router = useRouter();

  return (
    <Nav>
      <ul>
        <li>
          <Link href={`/`}>Works</Link>
        </li>
        <li>
          <Link
            href="/contact"
            className={router.pathname == "/contact" ? "active" : ""}
          >
            Contact
          </Link>
        </li>
      </ul>
    </Nav>
  );
}
