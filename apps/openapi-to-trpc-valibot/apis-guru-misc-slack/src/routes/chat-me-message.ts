import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatMeMessageRouter = t.router({
  postChatMeMessage: t.procedure
    .output(
      v.pipe(
        v.strictObject({
          channel: v.optional(DefsChannelSchema),
          ok: DefsOkTrueSchema,
          ts: v.optional(DefsTsSchema),
        }),
        v.description('Schema for successful response from chat.meMessage method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
