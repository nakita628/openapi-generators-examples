import { os } from '@orpc/server'
import * as v from 'valibot'
import { PersonSchema, PersonSingleSchema } from '../components'

export const getCreators = os
  .route({
    method: 'GET',
    path: '/creators',
    tags: ['creators'],
    summary: 'Get a list of game creators.',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PersonSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreatorsId = os
  .route({
    method: 'GET',
    path: '/creators/{id}',
    tags: ['creators'],
    summary: 'Get details of the creator.',
  })
  .input(v.object({ id: v.string() }))
  .output(PersonSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
