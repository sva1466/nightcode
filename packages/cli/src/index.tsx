import { createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { useEffect } from "react";
import { Header } from "./components/header";
import { InputBar } from "./components/input-bar";
import { ToastProvider } from "./providers/toast";
import { KeyboardLayerProvider } from "./providers/keyboard-layer";
import { DialogProvider } from "./providers/dialog";
import { ThemeProvider, useTheme } from "./providers/theme";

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
function ThemeRoot() {
  const { colors } = useTheme();

  return (
    <box
      alignItems="center"
      justifyContent="center"
      backgroundColor={colors.background}
      width="100%"
      height="100%"
      gap={2}
    >
      <Header />

      <box width="100%" maxWidth={78} paddingX={2}>
        <InputBar onSubmit={() => {}} />
      </box>
    </box>
  );
}

function App() {
  useEffect(() => {
    console.log("App mounted");

    return () => {
      console.log("App unmounting...");
    };
  }, []);

  return (
    <ThemeProvider>
      <KeyboardLayerProvider>
        <DialogProvider>
          <ToastProvider>
            <ThemeRoot />
          </ToastProvider>
        </DialogProvider>
      </KeyboardLayerProvider>
    </ThemeProvider>
  );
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
