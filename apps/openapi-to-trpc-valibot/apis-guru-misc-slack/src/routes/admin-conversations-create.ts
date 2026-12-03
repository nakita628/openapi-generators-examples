import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsCreateRouter = t.router({
  postAdminConversationsCreate: t.procedure
    .output(
      v.pipe(
        v.strictObject({ channel_id: v.optional(DefsChannelIdSchema), ok: DefsOkTrueSchema }),
        v.description('Schema for successful response of admin.conversations.create'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
