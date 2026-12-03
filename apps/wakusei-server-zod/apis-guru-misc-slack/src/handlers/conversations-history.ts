import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsMessageSchema } from '../components'

export const getConversationsHistory = os
  .route({
    method: 'GET',
    path: '/conversations.history',
    tags: ['conversations'],
    description: "Fetches a conversation's history of messages and events.",
    successDescription: "Typical success response containing a channel's messages",
  })
  .input(
    z.object({
      token: z.string().exactOptional(),
      channel: z.string().exactOptional(),
      latest: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      oldest: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      inclusive: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({
        channel_actions_count: z.int(),
        channel_actions_ts: z.any(),
        has_more: z.boolean(),
        messages: z
          .array(ObjsMessageSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        ok: DefsOkTrueSchema,
        pin_count: z.int(),
      })
      .meta({ description: 'Schema for successful response from conversations.history method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
