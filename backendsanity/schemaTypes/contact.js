// schemas/contact.js
export default {
  name: 'contact',
  title: 'Contact Section',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Section Title',
      type: 'string',
      description: 'The main heading for the contact section (e.g., "Get in Touch").',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Section Description',
      type: 'text',
      description: 'A brief description below the heading (e.g., "Let’s collaborate to bring your ideas to life...").',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Platform Name',
              type: 'string',
              description: 'Name of the social platform (e.g., "Twitter", "GitHub").',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'link',
              title: 'URL',
              type: 'url',
              description: 'The URL for the social profile (e.g., "https://twitter.com/dave").',
              validation: (Rule) =>
                Rule.required().uri({
                  scheme: ['https', 'mailto'],
                  allowRelative: false,
                }),
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'string',
              description: 'The icon to display (e.g., "FaTwitter", "FaGithub"). Must match icon names used in the frontend.',
              options: {
                list: [
                  { title: 'Email', value: 'FaEnvelope' },
                  { title: 'Twitter', value: 'FaTwitter' },
                  { title: 'GitHub', value: 'FaGithub' },
                  { title: 'LinkedIn', value: 'FaLinkedin' },
                ],
              },
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'ariaLabel',
              title: 'Aria Label',
              type: 'string',
              description: 'Accessibility label for the link (e.g., "Visit Dave on Twitter").',
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'link',
            },
          },
        },
      ],
      description: 'List of social media or contact links to display.',
      validation: (Rule) => Rule.min(1).max(6).unique(),
    },
    {
      name: 'formspreeEndpoint',
      title: 'Formspree Endpoint',
      type: 'string',
      description: 'The Formspree endpoint URL for form submissions (e.g., "https://formspree.io/f/mwpolkno"). Optional.',
      validation: (Rule) =>
        Rule.uri({
          scheme: ['https'],
          allowRelative: false,
        }).optional(),
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'Contact Section',
        subtitle: subtitle ? subtitle.substring(0, 50) + '...' : 'No description',
      };
    },
  },
};