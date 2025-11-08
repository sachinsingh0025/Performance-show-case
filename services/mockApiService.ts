
import { Article } from '../types';

const mockData: Article[] = [
  { id: 1, title: "Understanding React Hooks" },
  { id: 2, title: "A Guide to TypeScript" },
  { id: 3, title: "Performance Best Practices" },
  { id: 4, title: "CSS Grid and Flexbox" },
];

export const mockFetchData = (): Promise<Article[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockData);
    }, 1500); // Simulate network delay
  });
};
