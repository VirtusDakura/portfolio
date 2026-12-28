import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'experience',
    title: 'Experience & Education',
    type: 'document',
    fields: [
        defineField({
            name: 'type',
            title: 'Entry Type',
            type: 'string',
            initialValue: 'work',
            options: {
                list: [
                    { title: 'Work Experience', value: 'work' },
                    { title: 'Education', value: 'education' },
                ],
                layout: 'radio',
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'role',
            title: 'Role / Degree Title',
            type: 'string',
            description: 'e.g., "Software Engineer" or "B.Sc. Computer Science"',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'organization',
            title: 'Company / Institution',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'string',
            description: 'e.g., "Accra, Ghana" or "Remote"',
        }),
        defineField({
            name: 'period',
            title: 'Time Period',
            type: 'string',
            description: 'e.g., "2024 – Present" or "2021 – 2025"',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'current',
            title: 'Current Role / Ongoing',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'summary',
            title: 'Summary',
            type: 'text',
            rows: 3,
        }),
        defineField({
            name: 'highlights',
            title: 'Key Achievements / Coursework',
            type: 'array',
            of: [{ type: 'string' }],
        }),
        defineField({
            name: 'technologies',
            title: 'Technologies Used',
            type: 'array',
            of: [{ type: 'string' }],
        }),
        defineField({
            name: 'order',
            title: 'Display Order',
            type: 'number',
            description: 'Lower numbers appear first (e.g., 1 for most recent)',
        }),
    ],
    orderings: [
        {
            title: 'Display Order',
            name: 'orderAsc',
            by: [{ field: 'order', direction: 'asc' }],
        },
    ],
    preview: {
        select: {
            title: 'role',
            organization: 'organization',
            period: 'period',
            type: 'type',
        },
        prepare({ title, organization, period, type }) {
            const prefix = type === 'education' ? '🎓' : '💼'
            return {
                title: `${prefix} ${title}`,
                subtitle: [organization, period].filter(Boolean).join(' • '),
            }
        },
    },
})
