import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetReadOnlyID = os
  .route({
    method: 'GET',
    path: '/getReadOnlyID',
    tags: ['pad'],
    summary: 'returns the read only link of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ readOnlyID: z.string().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetReadOnlyID = os
  .route({
    method: 'POST',
    path: '/getReadOnlyID',
    tags: ['pad'],
    summary: 'returns the read only link of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ readOnlyID: z.string().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
