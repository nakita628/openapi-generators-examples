import { os } from '@orpc/server'
import * as z from 'zod'

export const getCreateGroup = os
  .route({
    method: 'GET',
    path: '/createGroup',
    tags: ['group'],
    summary: 'creates a new group',
    successDescription: 'ok (code 0)',
  })
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateGroup = os
  .route({
    method: 'POST',
    path: '/createGroup',
    tags: ['group'],
    summary: 'creates a new group',
    successDescription: 'ok (code 0)',
  })
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
