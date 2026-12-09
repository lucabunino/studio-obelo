import {TagIcon} from '@sanity/icons/Tag'
import {uniqueSlugAcross} from './fields/uniqueSlugAcross'

export default {
	name: 'tag',
	type: 'document',
	icon: TagIcon,
	fields: [
		{
			name: 'title',
			type: 'string',
			validation: Rule => Rule.required(),
		},
		{
			name: 'slug',
			type: 'slug',
			validation: Rule => Rule.required(),
			options: {source: 'title', maxLength: 96, isUnique: uniqueSlugAcross(['service', 'tag'])},
		},
	],
}
