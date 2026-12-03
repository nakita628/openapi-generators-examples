import { os } from '@orpc/server'
import * as z from 'zod'

export const getResponseHeaders = os
  .route({
    method: 'GET',
    path: '/response-headers',
    tags: ['Response inspection'],
    summary: 'Returns a set of response headers from the query string.',
    successDescription: 'Response headers',
  })
  .input(
    z.object({
      freeform: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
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
    z.object({
      freeform: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
