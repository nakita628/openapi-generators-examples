import { os } from '@orpc/server'
import * as v from 'valibot'

export const getResponseHeaders = os
  .route({
    method: 'GET',
    path: '/response-headers',
    tags: ['Response inspection'],
    summary: 'Returns a set of response headers from the query string.',
    successDescription: 'Response headers',
  })
  .input(
    v.object({
      freeform: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResponseHeaders = os
  .route({
    method: 'POST',
    path: '/response-headers',
    tags: ['Response inspection'],
    summary: 'Returns a set of response headers from the query string.',
    successDescription: 'Response headers',
  })
  .input(
    v.object({
      freeform: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
