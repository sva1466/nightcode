import { createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { RootLayout } from "./layouts/root-layout";
import { useEffect } from "react";
import { Home } from "./screens/home";
import { NewSession } from "./screens/new-session";
import { Session } from "./screens/session";

const router = createMemoryRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "sessions/new",
        element: <NewSession />,
      },
      {
        path: "sessions/:id",
        element: <Session />,
      },
    ],
  },
]);

console.log({
  pid: process.pid,
  ppid: process.ppid,
});

// ------------------------------------------------------------
// Перехват ошибок
// ------------------------------------------------------------
process.on("uncaughtException", (error) => {
  console.error("❌ Непойманная ошибка:", error);
});

// ------------------------------------------------------------
// Компонент App
// ------------------------------------------------------------

function App() {
  useEffect(() => {
    console.log("App mounted");

    return () => {
      console.log("App unmounting...");
    };
  }, []);

  return <RouterProvider router={router} />;
}

// ------------------------------------------------------------
// Запуск
// ------------------------------------------------------------
async function main() {
  try {
    console.log("🚀 Запуск OpenTUI приложения...");

    const renderer = await createCliRenderer({
      targetFps: 60,
      exitOnCtrlC: false,

      // ВАЖНО: тестируем без alternate-screen
      screenMode: "main-screen",
    });

    createRoot(renderer).render(<App />);

    renderer.on("destroy", () => {
      console.log("💀 Renderer destroyed");

      console.log({
        pid: process.pid,
        ppid: process.ppid,
      });

      // Даём Bun завершиться естественным образом
      process.exitCode = 0;
    });
  } catch (error) {
    console.error("❌ Ошибка при запуске:", error);
    process.exit(1);
  }
}

main();
