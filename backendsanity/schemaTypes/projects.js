export default {
    name: 'projects',
    title: 'Projects Section',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Section Title',
        type: 'string',
        description: 'Title of the Projects section (e.g., "Projects").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'description',
        title: 'Section Description',
        type: 'text',
        description: 'Brief description of the projects (e.g., "A curated showcase...").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'projectsList',
        title: 'Projects List',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'title',
                title: 'Project Title',
                type: 'string',
                description: 'Name of the project (e.g., "Crypto Dashboard").',
                validation: Rule => Rule.required(),
              },
              {
                name: 'description',
                title: 'Project Description',
                type: 'text',
                description: 'Short description of the project.',
                validation: Rule => Rule.required(),
              },
              {
                name: 'image',
                title: 'Project Image',
                type: 'image',
                description: 'Image preview for the project. Recommended size: 600x400px.',
                options: {
                  hotspot: true, // Enable image hotspot for cropping
                },
                validation: Rule => Rule.required(),
              },
              {
                name: 'tags',
                title: 'Tags',
                type: 'array',
                of: [{ type: 'string' }],
                description: 'Technologies used in the project (e.g., "React", "Web3.js").',
                validation: Rule => Rule.required().min(1),
              },
              {
                name: 'link',
                title: 'Project Link',
                type: 'url',
                description: 'URL to the live project or demo.',
                validation: Rule => Rule.required().uri({ scheme: ['https'] }),
              },
            ],
          },
        ],
        description: 'List of projects with titles, descriptions, images, tags, and links.',
        validation: Rule => Rule.required().min(1),
      },
    ],
    preview: {
      select: {
        title: 'title',
        projectsCount: 'projectsList.length',
      },
      prepare({ title, projectsCount }) {
        return {
          title: `Projects: ${title}`,
          subtitle: `${projectsCount || 0} project(s)`,
        };
      },
    },
  };