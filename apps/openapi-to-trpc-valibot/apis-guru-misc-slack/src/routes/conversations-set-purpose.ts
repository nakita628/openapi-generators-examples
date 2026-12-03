import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsSetPurposeRouter = t.router({
  postConversationsSetPurpose: t.procedure
    .output(
      v.pipe(
        v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from conversations.setPurpose method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
