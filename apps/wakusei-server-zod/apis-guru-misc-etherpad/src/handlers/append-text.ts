import { os } from '@orpc/server'
import * as z from 'zod'

export const getAppendText = os
  .route({ method: 'GET', path: '/appendText', successDescription: 'ok (code 0)' })
  .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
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

export const postAppendText = os
  .route({ method: 'POST', path: '/appendText', successDescription: 'ok (code 0)' })
  .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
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
