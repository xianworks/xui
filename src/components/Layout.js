
import Navbar from "./Navbar.js";

export default function Layout(content) {
  return `
    ${Navbar()}
    <main class="p-4">${content}</main>
  `;
}
