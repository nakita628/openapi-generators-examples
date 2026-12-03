import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ slug: type('string') }))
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
    type({
      slug: type('string'),
      'title?': type('string').describe('Title of the page.'),
      'type?': type("'basic' | 'error' | 'link'").describe(
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
      ),
      'body?': type('string').describe(
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
      ),
      'category?': type('string').describe(
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
      ),
      'hidden?': type('boolean').describe('Visibility of the page.'),
      'order?': type('number.integer').describe(
        'The position of the page in your project sidebar.',
      ),
      'parentDoc?': type('string').describe("The parent doc's ID, if the page is a subpage."),
      'error?': type({
        'code?': type('string').describe('The error code for docs with the "error" type.'),
      }),
      'categorySlug?': type('string').describe(
        'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
      ),
      'parentDocSlug?': type('string').describe(
        'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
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
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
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
  .input(type({ search: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
