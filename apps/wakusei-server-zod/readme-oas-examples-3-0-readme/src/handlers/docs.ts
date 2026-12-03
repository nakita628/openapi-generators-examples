import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ slug: z.string() }))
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
    z.object({
      slug: z.string(),
      title: z.string().meta({ description: 'Title of the page.' }).exactOptional(),
      type: z
        .enum(['basic', 'error', 'link'])
        .meta({
          description:
            'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
        })
        .exactOptional(),
      body: z
        .string()
        .meta({
          description:
            'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
        })
        .exactOptional(),
      category: z
        .string()
        .meta({
          description:
            'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
        })
        .exactOptional(),
      hidden: z.boolean().meta({ description: 'Visibility of the page.' }).exactOptional(),
      order: z
        .int()
        .meta({ description: 'The position of the page in your project sidebar.', examples: [999] })
        .exactOptional(),
      parentDoc: z
        .string()
        .meta({ description: "The parent doc's ID, if the page is a subpage." })
        .exactOptional(),
      error: z
        .object({
          code: z
            .string()
            .meta({ description: 'The error code for docs with the "error" type.' })
            .exactOptional(),
        })
        .exactOptional(),
      categorySlug: z
        .string()
        .meta({
          description:
            'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
        })
        .exactOptional(),
      parentDocSlug: z
        .string()
        .meta({
          description:
            'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
        })
        .exactOptional(),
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
  .input(z.object({ slug: z.string() }))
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
  .input(z.object({ slug: z.string() }))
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
  .input(z.object({ search: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
