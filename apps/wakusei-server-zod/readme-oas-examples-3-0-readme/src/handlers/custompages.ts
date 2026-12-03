import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomPageSchema } from '../components'

export const getCustompages = os
  .route({
    method: 'GET',
    path: '/custompages',
    tags: ['Custom Pages'],
    summary: 'Get custom pages',
    description: 'Returns a list of custom pages.',
    successDescription: 'The list of custom pages.',
  })
  .input(
    z.object({
      perPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustompages = os
  .route({
    method: 'POST',
    path: '/custompages',
    tags: ['Custom Pages'],
    summary: 'Create custom page',
    description: 'Create a new custom page inside of this project.',
    successStatus: 201,
    successDescription: 'The custom page was successfully created.',
  })
  .input(CustomPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustompagesSlug = os
  .route({
    method: 'GET',
    path: '/custompages/{slug}',
    tags: ['Custom Pages'],
    summary: 'Get custom page',
    description: 'Returns the custom page with this slug.',
    successDescription: 'The custom page exists and has been returned.',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustompagesSlug = os
  .route({
    method: 'PUT',
    path: '/custompages/{slug}',
    tags: ['Custom Pages'],
    summary: 'Update custom page',
    description: 'Update a custom page with this slug.',
    successDescription: 'The custom page was successfully updated.',
  })
  .input(
    z.object({
      slug: z.string(),
      title: z.string().meta({ description: 'Title of the custom page.' }),
      body: z
        .string()
        .meta({ description: 'Body formatted in Markdown (displayed by default).' })
        .exactOptional(),
      html: z
        .string()
        .meta({
          description:
            'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
        })
        .exactOptional(),
      htmlmode: z
        .boolean()
        .default(false)
        .meta({
          description:
            '**true** if `html` should be displayed, **false** if `body` should be displayed.',
        })
        .exactOptional(),
      hidden: z
        .boolean()
        .default(true)
        .meta({ description: 'Visibility of the custom page.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustompagesSlug = os
  .route({
    method: 'DELETE',
    path: '/custompages/{slug}',
    tags: ['Custom Pages'],
    summary: 'Delete custom page',
    description: 'Delete the custom page with this slug.',
    successStatus: 204,
    successDescription: 'The custom page was successfully updated.',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
