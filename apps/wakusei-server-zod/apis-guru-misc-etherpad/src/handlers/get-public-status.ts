import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetPublicStatus = os
  .route({
    method: 'GET',
    path: '/getPublicStatus',
    tags: ['pad'],
    summary: 'return true of false',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ publicStatus: z.boolean().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetPublicStatus = os
  .route({
    method: 'POST',
    path: '/getPublicStatus',
    tags: ['pad'],
    summary: 'return true of false',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ publicStatus: z.boolean().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
