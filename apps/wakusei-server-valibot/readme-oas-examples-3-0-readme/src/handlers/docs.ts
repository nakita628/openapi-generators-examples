import { os } from '@orpc/server'
import * as v from 'valibot'
import { DocSchemaPostSchema, DocSchemaResponseSchema } from '../components'

export const getDocsSlug = os
  .route({
    method: 'GET',
    path: '/docs/{slug}',
    tags: ['Docs'],
    summary: 'Get doc',
    description: 'Returns the doc with this slug.',
    successDescription: 'The doc exists and has been returned.',
  })
  .input(v.object({ slug: v.string() }))
  .output(DocSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDocsSlug = os
  .route({
    method: 'PUT',
    path: '/docs/{slug}',
    tags: ['Docs'],
    summary: 'Update doc',
    description: 'Update a doc with this slug.',
    successDescription: 'The doc was successfully updated.',
  })
  .input(
    v.object({
      slug: v.string(),
      title: v.optional(v.pipe(v.string(), v.description('Title of the page.'))),
      type: v.optional(
        v.pipe(
          v.picklist(['basic', 'error', 'link']),
          v.description(
            'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
          ),
        ),
      ),
      body: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
          ),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
          ),
        ),
      ),
      hidden: v.optional(v.pipe(v.boolean(), v.description('Visibility of the page.'))),
      order: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The position of the page in your project sidebar.'),
          v.metadata({ examples: [999] }),
        ),
      ),
      parentDoc: v.optional(
        v.pipe(v.string(), v.description("The parent doc's ID, if the page is a subpage.")),
      ),
      error: v.optional(
        v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.description('The error code for docs with the "error" type.'),
            ),
          }),
        ),
      ),
      categorySlug: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
          ),
        ),
      ),
      parentDocSlug: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
          ),
        ),
      ),
    }),
  )
  .output(DocSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocsSlug = os
  .route({
    method: 'DELETE',
    path: '/docs/{slug}',
    tags: ['Docs'],
    summary: 'Delete doc',
    description: 'Delete the doc with this slug.',
    successStatus: 204,
    successDescription: 'The doc was successfully updated.',
  })
  .input(v.object({ slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocsSlugProduction = os
  .route({
    method: 'GET',
    path: '/docs/{slug}/production',
    tags: ['Docs'],
    summary: 'Get production doc',
    description:
      'This is intended for use by enterprise users with staging enabled. This endpoint will return the live version of your document, whereas the standard endpoint will always return staging.',
    successDescription: 'The doc exists and has been returned.',
  })
  .input(v.object({ slug: v.string() }))
  .output(DocSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocs = os
  .route({
    method: 'POST',
    path: '/docs',
    tags: ['Docs'],
    summary: 'Create doc',
    description: 'Create a new doc inside of this project.',
    successStatus: 201,
    successDescription: 'The doc was successfully created.',
  })
  .input(DocSchemaPostSchema)
  .output(DocSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocsSearch = os
  .route({
    method: 'POST',
    path: '/docs/search',
    tags: ['Docs'],
    summary: 'Search docs',
    description: 'Returns all docs that match the search.',
    successDescription: 'The search was successful and results were returned.',
  })
  .input(v.object({ search: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
