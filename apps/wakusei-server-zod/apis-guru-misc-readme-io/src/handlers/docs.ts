import { os } from '@orpc/server'
import * as z from 'zod'
import { DocSchema } from '../components'

export const postDocs = os
  .route({
    method: 'POST',
    path: '/docs',
    tags: ['Docs'],
    summary: 'Create doc',
    description: 'Create a new doc inside of this project',
    successStatus: 201,
    successDescription: 'The doc has successfully been created',
  })
  .input(DocSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocsSearch = os
  .route({
    method: 'POST',
    path: '/docs/search',
    tags: ['Docs'],
    summary: 'Search docs',
    description: 'Returns all docs that match the search',
    successDescription: 'The search was successful and results were returned',
  })
  .input(z.object({ search: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocsSlug = os
  .route({
    method: 'GET',
    path: '/docs/{slug}',
    tags: ['Docs'],
    summary: 'Get doc',
    description: 'Returns the doc with this slug',
    successDescription: 'The doc exists and has been returned',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDocsSlug = os
  .route({
    method: 'PUT',
    path: '/docs/{slug}',
    tags: ['Docs'],
    summary: 'Update doc',
    description: 'Update a doc with this slug',
    successDescription: 'The doc has successfully been updated',
  })
  .input(
    z.object({
      slug: z.string(),
      body: z
        .string()
        .meta({
          description:
            'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
        })
        .exactOptional(),
      category: z
        .string()
        .meta({
          description:
            'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
        }),
      hidden: z
        .boolean()
        .default(true)
        .meta({ description: 'Visibility of the page' })
        .exactOptional(),
      parentDoc: z
        .string()
        .meta({
          description:
            'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
        })
        .exactOptional(),
      title: z.string().meta({ description: 'Title of the page' }),
      type: z
        .enum(['basic', 'error', 'link'])
        .meta({
          description:
            'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocsSlug = os
  .route({
    method: 'DELETE',
    path: '/docs/{slug}',
    tags: ['Docs'],
    summary: 'Delete doc',
    description: 'Delete the doc with this slug',
    successStatus: 204,
    successDescription: 'The doc has successfully been updated',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
