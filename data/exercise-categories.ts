export interface ExerciseCategory {
  id: string;
  name: string;
  description: string;
}

/** Tag groups shown in the library filter and on an exercise. */
export const exerciseCategories: ExerciseCategory[] = [
  {
    id: "back-care-sciatica",
    name: "Back Care / Sciatica Prevention",
    description:
      "Recurring right-sided low back flare after heavy lifting, possible early nerve irritation. Avoid loaded spinal flexion and heavy deadlifts until cleared. If tingling ever radiates below the knee, or numbness/weakness appears, see a PT or doctor before continuing.",
  },
];

export function categoryById(id: string): ExerciseCategory | undefined {
  return exerciseCategories.find((category) => category.id === id);
}

export function categoriesFor(ids: string[] | undefined): ExerciseCategory[] {
  if (!ids) {
    return [];
  }
  return ids.flatMap((id) => {
    const category = categoryById(id);
    return category ? [category] : [];
  });
}
