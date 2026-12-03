import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsRenameRouter = t.router({
  postConversationsRename: t.procedure
    .output(
      v.pipe(
        v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from conversations.rename method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
