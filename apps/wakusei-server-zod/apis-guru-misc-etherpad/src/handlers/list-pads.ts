import { os } from '@orpc/server'
import * as z from 'zod'

export const getListPads = os
  .route({
    method: 'GET',
    path: '/listPads',
    tags: ['group'],
    summary: 'returns all pads of this group',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ groupID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListPads = os
  .route({
    method: 'POST',
    path: '/listPads',
    tags: ['group'],
    summary: 'returns all pads of this group',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ groupID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
