import { os } from '@orpc/server'
import * as z from 'zod'

export const getListAllGroups = os
  .route({
    method: 'GET',
    path: '/listAllGroups',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ groupIDs: z.array(z.string()).exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListAllGroups = os
  .route({
    method: 'POST',
    path: '/listAllGroups',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ groupIDs: z.array(z.string()).exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
