import { os } from '@orpc/server'
import * as z from 'zod'

export const getCreateGroupPad = os
  .route({
    method: 'GET',
    path: '/createGroupPad',
    tags: ['group'],
    summary: 'creates a new pad in this group',
    successDescription: 'ok (code 0)',
  })
  .input(
    z.object({
      groupID: z.string().exactOptional(),
      padName: z.string().exactOptional(),
      text: z.string().exactOptional(),
    }),
  )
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

export const postCreateGroupPad = os
  .route({
    method: 'POST',
    path: '/createGroupPad',
    tags: ['group'],
    summary: 'creates a new pad in this group',
    successDescription: 'ok (code 0)',
  })
  .input(
    z.object({
      groupID: z.string().exactOptional(),
      padName: z.string().exactOptional(),
      text: z.string().exactOptional(),
    }),
  )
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
