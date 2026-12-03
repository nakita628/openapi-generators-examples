import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsMessageSchema } from '../components'

const t = initTRPC.create()

export const conversationsHistoryRouter = t.router({
  getConversationsHistory: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        latest: z.number().exactOptional(),
        oldest: z.number().exactOptional(),
        inclusive: z.boolean().exactOptional(),
        limit: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
