import { os } from '@orpc/server'
import * as z from 'zod'

export const getPadUsersCount = os
  .route({
    method: 'GET',
    path: '/padUsersCount',
    tags: ['pad'],
    summary: 'returns the number of user that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ padUsersCount: z.int().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPadUsersCount = os
  .route({
    method: 'POST',
    path: '/padUsersCount',
    tags: ['pad'],
    summary: 'returns the number of user that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ padUsersCount: z.int().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
