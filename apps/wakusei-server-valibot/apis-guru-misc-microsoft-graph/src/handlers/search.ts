import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphSearchEntitySchema, MicrosoftGraphSearchRequestSchema } from '../components'

export const getSearch = os
  .route({ method: 'GET', path: '/search', tags: ['search.searchEntity'], summary: 'Get search' })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('id')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSearch = os
  .route({
    method: 'PATCH',
    path: '/search',
    tags: ['search.searchEntity'],
    summary: 'Update search',
  })
  .input(MicrosoftGraphSearchEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchMicrosoftGraphQuery = os
  .route({
    method: 'POST',
    path: '/search/microsoft.graph.query',
    tags: ['search.Actions'],
    summary: 'Invoke action query',
    successStatus: 201,
  })
  .input(v.partial(v.object({ requests: v.array(MicrosoftGraphSearchRequestSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
