import { WORLDS, HERO_AVATARS, SHOP_ITEMS, LAB_TEMPLATES } from "./worlds.js";
import { LESSONS_1_74 } from "./lessons-1-74.js";
import { LESSONS_75_105 } from "./lessons-75-105.js";
import { LESSONS_106_150 } from "./lessons-106-150.js";

export { WORLDS, HERO_AVATARS, SHOP_ITEMS, LAB_TEMPLATES };

export const LESSONS = [...LESSONS_1_74, ...LESSONS_75_105, ...LESSONS_106_150];

export function getLessonByDay(day) {
  return LESSONS.find((l) => l.day === Number(day)) || LESSONS[0];
}

export function getWorldById(id) {
  return WORLDS.find((w) => w.id === Number(id)) || WORLDS[0];
}
