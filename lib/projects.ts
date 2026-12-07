
export type Project = {
    slug: string;
    name: string;
    description: string;
};

export const projects: Project[] = [
    {
        slug: "blog",
        name: "Blog",
        description: "My personal blog built with Next.js"
    },
    {
        slug: "patient-record-management-system",
        name: "Patient Record Management System",
        description: "A system for managing patient records"
    },
    {
        slug: "book-management-system",
        name: "Book Management System",
        description: "A system for managing books"
    }
];

export function getProject(slug: string) {
    return projects.find((p) => p.slug === slug);
}
