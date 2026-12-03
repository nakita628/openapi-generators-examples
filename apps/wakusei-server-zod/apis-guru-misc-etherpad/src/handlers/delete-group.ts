import { os } from '@orpc/server'
import * as z from 'zod'

export const getDeleteGroup = os
  .route({
    method: 'GET',
    path: '/deleteGroup',
    tags: ['group'],
    summary: 'deletes a group',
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

export const postDeleteGroup = os
  .route({
    method: 'POST',
    path: '/deleteGroup',
    tags: ['group'],
    summary: 'deletes a group',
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
