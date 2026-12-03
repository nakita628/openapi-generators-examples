import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetRevisionChangeset = os
  .route({ method: 'GET', path: '/getRevisionChangeset', successDescription: 'ok (code 0)' })
  .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({})
        .meta({ examples: [null] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetRevisionChangeset = os
  .route({ method: 'POST', path: '/getRevisionChangeset', successDescription: 'ok (code 0)' })
  .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({})
        .meta({ examples: [null] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
