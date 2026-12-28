import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

// Sanity client configuration
export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || '6ajwuesb',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  useCdn: true,
  apiVersion: '2026-04-18',
});

// Image URL builder
const builder = imageUrlBuilder(client);

// Helper function to get image URLs from Sanity
export function urlFor(source) {
  return builder.image(source);
}

// Fetch all portfolio sections in a single GROQ request
export async function getPortfolioData() {
  const query = `{
    "hero": *[_type == "hero"][0] {
      name,
      greeting,
      roles,
      bio,
      location,
      profileImage,
      resumeFile {
        asset-> {
          url
        }
      },
      socialLinks
    },
    "about": *[_type == "about"][0] {
      title,
      subtitle,
      aboutImage,
      heading,
      paragraphs,
      stats,
      techStack
    },
    "projects": *[_type == "project"] | order(order asc) {
      _id,
      name,
      "slug": slug.current,
      description,
      longDescription,
      role,
      timeline,
      problem,
      solution,
      impact,
      image,
      technologies,
      github,
      demo,
      category,
      featured,
      order
    },
    "skills": *[_type == "skill"] | order(order asc) {
      _id,
      title,
      description,
      icon,
      iconColor,
      technologies,
      highlights,
      gradientColor,
      order
    },
    "experiences": *[_type == "experience"] | order(order asc) {
      _id,
      type,
      role,
      organization,
      location,
      period,
      current,
      summary,
      highlights,
      technologies,
      order
    }
  }`;
  return client.fetch(query);
}

// Fetch hero section data
export async function getHero() {
  const query = `*[_type == "hero"][0] {
    name,
    greeting,
    roles,
    bio,
    location,
    profileImage,
    resumeFile {
      asset-> {
        url
      }
    },
    socialLinks
  }`;
  return client.fetch(query);
}

// Fetch about section data
export async function getAbout() {
  const query = `*[_type == "about"][0] {
    title,
    subtitle,
    aboutImage,
    heading,
    paragraphs,
    stats,
    techStack
  }`;
  return client.fetch(query);
}

// Fetch all projects
export async function getProjects() {
  const query = `*[_type == "project"] | order(order asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    longDescription,
    image,
    technologies,
    github,
    demo,
    category,
    featured,
    order
  }`;
  return client.fetch(query);
}

// Fetch featured projects only
export async function getFeaturedProjects() {
  const query = `*[_type == "project" && featured == true] | order(order asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    longDescription,
    image,
    technologies,
    github,
    demo,
    category,
    featured
  }`;
  return client.fetch(query);
}

// Fetch all skills/services
export async function getSkills() {
  const query = `*[_type == "skill"] | order(order asc) {
    _id,
    title,
    description,
    icon,
    iconColor,
    technologies,
    highlights,
    gradientColor,
    order
  }`;
  return client.fetch(query);
}

// Fetch a single project by slug
export async function getProjectBySlug(slug) {
  const query = `*[_type == "project" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    description,
    longDescription,
    image,
    technologies,
    github,
    demo,
    category,
    featured
  }`;
  return client.fetch(query, { slug });
}

