import { os } from '@orpc/server'
import * as z from 'zod'

export const getCreatePad = os
  .route({
    method: 'GET',
    path: '/createPad',
    tags: ['pad'],
    description:
      'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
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

export const postCreatePad = os
  .route({
    method: 'POST',
    path: '/createPad',
    tags: ['pad'],
    description:
      'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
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
