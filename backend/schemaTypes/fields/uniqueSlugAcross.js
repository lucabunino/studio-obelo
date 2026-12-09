// Slug uniqueness across several document types (default isUnique is per-type only).
// Used where slugs share one namespace on the frontend, e.g. works ?filter=<slug>.
export function uniqueSlugAcross(types) {
	return async (slug, context) => {
		const {document, getClient} = context
		const id = document._id.replace(/^drafts\./, '')
		const client = getClient({apiVersion: '2025-01-01'})
		const count = await client.fetch(
			`count(*[_type in $types && slug.current == $slug && !(_id in [$draft, $published]) && !(_id in path('versions.**'))])`,
			{types, slug, draft: `drafts.${id}`, published: id},
		)
		return count === 0
	}
}
