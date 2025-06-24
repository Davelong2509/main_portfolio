export default {
    name: 'testimonials',
    title: 'Testimonials Section',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Section Title',
        type: 'string',
        description: 'Title of the Testimonials section (e.g., "What People Say").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'description',
        title: 'Section Description',
        type: 'text',
        description: 'Brief description of the testimonials (e.g., "Hear from clients and collaborators...").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'testimonialsList',
        title: 'Testimonials List',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'quote',
                title: 'Quote',
                type: 'text',
                description: 'Testimonial quote.',
                validation: Rule => Rule.required(),
              },
              {
                name: 'author',
                title: 'Author',
                type: 'string',
                description: 'Name of the person providing the testimonial.',
                validation: Rule => Rule.required(),
              },
              {
                name: 'role',
                title: 'Role',
                type: 'string',
                description: 'Professional role of the author (e.g., "Product Manager").',
                validation: Rule => Rule.required(),
              },
              {
                name: 'company',
                title: 'Company',
                type: 'string',
                description: 'Company name (optional).',
              },
            ],
          },
        ],
        description: 'List of testimonials with quotes, authors, roles, and optional companies.',
        validation: Rule => Rule.required().min(1),
      },
    ],
    preview: {
      select: {
        title: 'title',
        testimonialsCount: 'testimonialsList.length',
      },
      prepare({ title, testimonialsCount }) {
        return {
          title: `Testimonials: ${title}`,
          subtitle: `${testimonialsCount || 0} testimonial(s)`,
        };
      },
    },
  };