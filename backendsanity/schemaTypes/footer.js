export default {
  name: 'footer',
  title: 'Footer',
  type: 'document',
  fields: [
    {
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'id',
              title: 'ID',
              type: 'number',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'name',
              title: 'Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {
                list: [
                  { title: 'Instagram', value: 'FaInstagram' },
                  { title: 'GitHub', value: 'FaGithub' },
                  { title: 'Discord', value: 'FaDiscord' },
                  { title: 'Twitter', value: 'FaTwitter' },
                ],
              },
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'link',
              title: 'Link URL',
              type: 'url',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'ariaLabel',
              title: 'ARIA Label',
              type: 'string',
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
    },
    {
      name: 'legalLinks',
      title: 'Legal Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'id',
              title: 'ID',
              type: 'number',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'name',
              title: 'Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'link',
              title: 'Link URL',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'ariaLabel',
              title: 'ARIA Label',
              type: 'string',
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
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'Footer Settings',
      };
    },
  },
};