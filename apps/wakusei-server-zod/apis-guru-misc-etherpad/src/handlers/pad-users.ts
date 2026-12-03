import { os } from '@orpc/server'
import * as z from 'zod'

export const getPadUsers = os
  .route({
    method: 'GET',
    path: '/padUsers',
    tags: ['pad'],
    summary: 'returns the list of users that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          padUsers: z
            .array(
              z.object({
                colorId: z.string().exactOptional(),
                id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                timestamp: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPadUsers = os
  .route({
    method: 'POST',
    path: '/padUsers',
    tags: ['pad'],
    summary: 'returns the list of users that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          padUsers: z
            .array(
              z.object({
                colorId: z.string().exactOptional(),
                id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                timestamp: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
