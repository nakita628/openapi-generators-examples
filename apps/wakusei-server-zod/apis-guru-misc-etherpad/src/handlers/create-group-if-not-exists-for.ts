import { os } from '@orpc/server'
import * as z from 'zod'

export const getCreateGroupIfNotExistsFor = os
  .route({
    method: 'GET',
    path: '/createGroupIfNotExistsFor',
    tags: ['group'],
    summary: 'this functions helps you to map your application group ids to Etherpad group ids',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ groupMapper: z.string().exactOptional() }))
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

export const postCreateGroupIfNotExistsFor = os
  .route({
    method: 'POST',
    path: '/createGroupIfNotExistsFor',
    tags: ['group'],
    summary: 'this functions helps you to map your application group ids to Etherpad group ids',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ groupMapper: z.string().exactOptional() }))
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
