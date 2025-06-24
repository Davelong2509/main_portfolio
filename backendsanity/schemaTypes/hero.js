export default {
    name: 'hero',
    title: 'Hero Section',
    type: 'document',
    fields: [
      // Profile Card
      {
        name: 'name',
        title: 'Name',
        type: 'string',
        description: 'Your name displayed in the profile card (e.g., "Dave").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'title',
        title: 'Professional Title',
        type: 'string',
        description: 'Your job title (e.g., "Senior Frontend Developer").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'contactInfo',
        title: 'Contact Information',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'title',
                title: 'Title',
                type: 'string',
                description: 'Contact detail (e.g., "davidetalong00@gmail.com", "Nigeria", "www.davelong.com").',
                validation: Rule => Rule.required(),
              },
              {
                name: 'href',
                title: 'Link (Optional)',
                type: 'url',
                description: 'Optional URL for clickable contacts (e.g., "mailto:davidetalong00@gmail.com" or "https://www.davelong.com").',
              },
            ],
            preview: {
              select: {
                title: 'title',
                href: 'href',
              },
              prepare({ title, href }) {
                return {
                  title,
                  subtitle: href ? `Link: ${href}` : 'No link',
                };
              },
            },
          },
        ],
        description: 'List of contact details (email, location, website).',
      },
      {
        name: 'techStack',
        title: 'Tech Stack',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'name',
                title: 'Technology Name',
                type: 'string',
                description: 'Name of the technology (e.g., "HTML", "React").',
                validation: Rule => Rule.required(),
              },
              {
                name: 'level',
                title: 'Proficiency Level',
                type: 'number',
                description: 'Proficiency percentage (0–100, e.g., 90 for HTML).',
                validation: Rule => Rule.required().min(0).max(100),
              },
            ],
            preview: {
              select: {
                name: 'name',
                level: 'level',
              },
              prepare({ name, level }) {
                return {
                  title: name,
                  subtitle: `${level}%`,
                };
              },
            },
          },
        ],
        description: 'List of technologies and proficiency levels.',
      },
      {
        name: 'cvFile',
        title: 'CV File',
        type: 'file',
        description: 'Upload your CV file (e.g., PDF). Used for the "Download CV" button.',
        options: {
          accept: '.pdf',
        },
      },
  
      // Main Content
      {
        name: 'headline',
        title: 'Headline',
        type: 'string',
        description: 'Main headline (e.g., "Crafting Dynamic Web Experiences"). Highlighted words are handled in the frontend.',
        validation: Rule => Rule.required(),
      },
      {
        name: 'subheading',
        title: 'Subheading',
        type: 'string',
        description: `Subheading (e.g., "Hey, I'm Dave"). Highlighted words are handled in the frontend.`,
        validation: Rule => Rule.required(),
      },
      {
        name: 'description',
        title: 'Description',
        type: 'text',
        description: 'Short bio or pitch (e.g., "I transform ideas into pixel-perfect..."). Highlighted words are handled in the frontend.',
        validation: Rule => Rule.required(),
      },
      {
        name: 'ctaText',
        title: 'CTA Button Text',
        type: 'string',
        description: 'Text for the call-to-action button (e.g., "Start a Project").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'ctaLink',
        title: 'CTA Button Link',
        type: 'string',
        description: 'Link for the CTA button (e.g., "#contact").',
        validation: Rule => Rule.required(),
      },
  
      // Stats
      {
        name: 'stats',
        title: 'Stats',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'title',
                title: 'Title',
                type: 'string',
                description: 'Stat name (e.g., "Languages", "Experience").',
                validation: Rule => Rule.required(),
              },
              {
                name: 'value',
                title: 'Value',
                type: 'number',
                description: 'Numeric value (e.g., 3 for 3 years).',
                validation: Rule => Rule.required().min(0),
              },
              {
                name: 'unit',
                title: 'Unit',
                type: 'string',
                description: 'Unit of measurement (e.g., "Years").',
                validation: Rule => Rule.required(),
              },
            ],
            preview: {
              select: {
                title: 'title',
                value: 'value',
                unit: 'unit',
              },
              prepare({ title, value, unit }) {
                return {
                  title,
                  subtitle: `${value} ${unit}`,
                };
              },
            },
          },
        ],
        description: 'List of stats (e.g., years of experience, languages).',
      },
    ],
    preview: {
      select: {
        title: 'name',
        subtitle: 'title',
      },
      prepare({ title, subtitle }) {
        return {
          title: `Hero: ${title}`,
          subtitle,
        };
      },
    },
  };