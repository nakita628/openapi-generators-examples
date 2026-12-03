import { os } from '@orpc/server'
import * as z from 'zod'

export const getMovePad = os
  .route({ method: 'GET', path: '/movePad', successDescription: 'ok (code 0)' })
  .input(
    z.object({
      sourceID: z.string().exactOptional(),
      destinationID: z.string().exactOptional(),
      force: z.string().exactOptional(),
    }),
  )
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

export const postMovePad = os
  .route({ method: 'POST', path: '/movePad', successDescription: 'ok (code 0)' })
  .input(
    z.object({
      sourceID: z.string().exactOptional(),
      destinationID: z.string().exactOptional(),
      force: z.string().exactOptional(),
    }),
  )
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
