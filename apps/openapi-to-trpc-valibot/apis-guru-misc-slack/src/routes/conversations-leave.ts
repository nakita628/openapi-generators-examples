import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsLeaveRouter = t.router({
  postConversationsLeave: t.procedure
    .output(
      v.pipe(
        v.strictObject({ not_in_channel: v.optional(v.literal(true)), ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from conversations.leave method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
