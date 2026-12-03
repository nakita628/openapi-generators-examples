import { os } from '@orpc/server'
import * as z from 'zod'

export const getListSessionsOfGroup = os
  .route({
    method: 'GET',
    path: '/listSessionsOfGroup',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ groupID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          sessions: z
            .array(
              z.object({
                authorID: z.string().exactOptional(),
                groupID: z.string().exactOptional(),
                id: z.string().exactOptional(),
                validUntil: z.int().exactOptional(),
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

export const postListSessionsOfGroup = os
  .route({
    method: 'POST',
    path: '/listSessionsOfGroup',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ groupID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          sessions: z
            .array(
              z.object({
                authorID: z.string().exactOptional(),
                groupID: z.string().exactOptional(),
                id: z.string().exactOptional(),
                validUntil: z.int().exactOptional(),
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
