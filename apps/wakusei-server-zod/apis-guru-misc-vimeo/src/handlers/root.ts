import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['API Information'],
    summary: 'Get an API specification',
    successDescription: 'Standard request.',
  })
  .input(
    z.object({
      openapi: z
        .stringbool()
        .meta({ examples: ['true'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
