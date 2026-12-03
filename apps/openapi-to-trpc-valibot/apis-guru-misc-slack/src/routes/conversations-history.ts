import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsMessageSchema } from '../components'

const t = initTRPC.create()

export const conversationsHistoryRouter = t.router({
  getConversationsHistory: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          channel: v.string(),
          latest: v.number(),
          oldest: v.number(),
          inclusive: v.boolean(),
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({
          channel_actions_count: v.pipe(v.number(), v.integer()),
          channel_actions_ts: v.any(),
          has_more: v.boolean(),
          messages: v.pipe(
            v.array(ObjsMessageSchema),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          pin_count: v.pipe(v.number(), v.integer()),
        }),
        v.description('Schema for successful response from conversations.history method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
