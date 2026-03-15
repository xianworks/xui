
import Home from "./pages/Home.js";

const routes = {
  "/": Home
};

function NotFound() {
  return `
    <div class="p-6 text-center">
      <h2 class="text-xl font-bold">404 - Page Not Found</h2>
    </div>
  `;
}

export function router() {
  let path = location.hash.slice(1) || "/";
  if (!path.startsWith("/")) path = "/" + path;
  return (routes[path] || NotFound)();
}

export function initRouter(render) {
  const update = () => render(router());
  window.addEventListener("hashchange", update);
  update();
}
