import { os } from '@orpc/server'
import * as z from 'zod'

export const getCreateDiffHTML = os
  .route({
    method: 'GET',
    path: '/createDiffHTML',
    tags: ['pad'],
    successDescription: 'ok (code 0)',
  })
  .input(
    z.object({
      padID: z.string().exactOptional(),
      startRev: z.string().exactOptional(),
      endRev: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({}).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateDiffHTML = os
  .route({
    method: 'POST',
    path: '/createDiffHTML',
    tags: ['pad'],
    successDescription: 'ok (code 0)',
  })
  .input(
    z.object({
      padID: z.string().exactOptional(),
      startRev: z.string().exactOptional(),
      endRev: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({}).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
