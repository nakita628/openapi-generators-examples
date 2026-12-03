import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsSetConversationPrefsRouter = t.router({
  postAdminConversationsSetConversationPrefs: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema })
        .meta({
          description: 'Schema for successful response of admin.conversations.setConversationPrefs',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
