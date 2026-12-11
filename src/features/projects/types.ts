export type ProjectCategory = 'web' | 'mobile' | 'backend';
export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  approach: string;
  technologies: readonly string[];
  github?: `https://${string}`;
  demo?: `https://${string}`;
}
