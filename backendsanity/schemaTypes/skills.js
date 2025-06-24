export default {
    name: 'skills',
    title: 'Skills Section',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Section Title',
        type: 'string',
        description: 'Title of the Skills section (e.g., "My Expertise").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'description',
        title: 'Section Description',
        type: 'text',
        description: 'Brief description of the skills (e.g., "Continuously honing...").',
        validation: Rule => Rule.required(),
      },
      {
        name: 'skillsList',
        title: 'Skills List',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'title',
                title: 'Skill Title',
                type: 'string',
                description: 'Name of the skill (e.g., "HTML").',
                validation: Rule => Rule.required(),
              },
              {
                name: 'icon',
                title: 'Icon',
                type: 'string',
                description: 'Icon identifier for the skill (e.g., "html5", "css3", "js", "react").',
                options: {
                  list: [
                    { title: 'html5', value: 'html5' },
                    { title: 'css3', value: 'css3' },
                    { title: 'js', value: 'js' },
                    { title: 'react', value: 'react' },
                  ],
                },
                validation: Rule => Rule.required(),
              },
              {
                name: 'level',
                title: 'Proficiency Level',
                type: 'number',
                description: 'Proficiency level (0-100, e.g., 90 for 90%).',
                validation: Rule => Rule.required().min(0).max(100),
              },
            ],
          },
        ],
        description: 'List of skills with titles, icons, and proficiency levels.',
        validation: Rule => Rule.required().min(1),
      },
    ],
    preview: {
      select: {
        title: 'title',
        skillsCount: 'skillsList.length',
      },
      prepare({ title, skillsCount }) {
        return {
          title: `Skills: ${title}`,
          subtitle: `${skillsCount || 0} skill(s)`,
        };
      },
    },
  };