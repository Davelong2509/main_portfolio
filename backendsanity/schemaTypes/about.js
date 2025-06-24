export default {
    name: 'about',
    title: 'About Section',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
        description: 'Main title of the About section (e.g., "About Me").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'subtitle',
        title: 'Subtitle',
        type: 'string',
        description: 'Subtitle greeting (e.g., "Hello!").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'description',
        title: 'Description',
        type: 'array',
        of: [{ type: 'text' }],
        description: 'Array of paragraphs describing yourself. Use <span class="text-teal-300 font-medium"> for highlighted text (e.g., technologies).',
        validation: Rule => Rule.required().min(1),
      },
      {
        name: 'cta',
        title: 'CTA Button Text',
        type: 'string',
        description: 'Text for the call-to-action button (e.g., "Get in Touch").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'ctaLink',
        title: 'CTA Button Link',
        type: 'string',
        description: 'Link for the CTA button (e.g., "#contact").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'image',
        title: 'Profile Image',
        type: 'image',
        description: 'Profile image for the About section. Recommended size: 400x400px.',
        options: {
          hotspot: true, // Enable image hotspot for cropping
        },
        validation: Rule => Rule.required(),
      },
    ],
    preview: {
      select: {
        title: 'title',
        subtitle: 'subtitle',
        media: 'image',
      },
      prepare({ title, subtitle, media }) {
        return {
          title: `About: ${title}`,
          subtitle,
          media,
        };
      },
    },
  };