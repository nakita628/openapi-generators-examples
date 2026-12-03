import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      perPage: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
  .input(v.object({ slug: v.string() }))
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
    v.object({
      slug: v.string(),
      title: v.pipe(v.string(), v.description('Title of the custom page.')),
      body: v.optional(
        v.pipe(v.string(), v.description('Body formatted in Markdown (displayed by default).')),
      ),
      html: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
          ),
        ),
      ),
      htmlmode: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '**true** if `html` should be displayed, **false** if `body` should be displayed.',
          ),
        ),
      ),
      hidden: v.optional(
        v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the custom page.')),
      ),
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
  .input(v.object({ slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
