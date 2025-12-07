import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const projectsDirectory = path.join(process.cwd(), 'content/projects');

export interface ProjectMetadata {
  slug: string;
  title: string;
  description: string;
  date: string;
}

export interface ProjectData extends ProjectMetadata {
  content: string;
}

export function getAllProjects(): ProjectMetadata[] {
  // Prüfe ob Verzeichnis existiert
  if (!fs.existsSync(projectsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(projectsDirectory);
  const allProjectsData = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      // Entferne ".mdx" vom Dateinamen um die ID zu erhalten
      const slug = fileName.replace(/\.mdx$/, '');

      // Lese MDX-Datei als String
      const fullPath = path.join(projectsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      // Verwende gray-matter um Metadaten zu parsen
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        description: data.description || '',
        date: data.date || '',
      };
    });

  // Sortiere Projekte nach Datum
  return allProjectsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export function getProjectBySlug(slug: string): ProjectData | null {
  try {
    const fullPath = path.join(projectsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title || slug,
      description: data.description || '',
      date: data.date || '',
      content,
    };
  } catch (error) {
    console.error(`Error loading project ${slug}:`, error);
    return null;
  }
}
