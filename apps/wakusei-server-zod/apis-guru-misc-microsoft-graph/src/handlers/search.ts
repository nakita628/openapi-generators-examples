import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphSearchEntitySchema, MicrosoftGraphSearchRequestSchema } from '../components'

export const getSearch = os
  .route({ method: 'GET', path: '/search', tags: ['search.searchEntity'], summary: 'Get search' })
  .input(
    z.object({
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('id')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ requests: z.array(MicrosoftGraphSearchRequestSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
