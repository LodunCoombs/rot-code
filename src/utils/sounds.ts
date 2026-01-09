import uiClick from "../assets/sounds/ui-click.ogg";
import error from "../assets/sounds/error.ogg";
import enterRot from "../assets/sounds/enterRot.ogg";

export const SOUNDS = {
  CORRECT: "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3",
  WRONG: error,
  CLICK: uiClick,
  ENTER_ROT: enterRot,
};

export const playSound = (url: string) => {
  const audio = new Audio(url);
  audio.volume = 0.4;
  audio.play().catch((err) => console.error("Error playing sound:", err));
};
