import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsUnarchiveRouter = t.router({
  postAdminConversationsUnarchive: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema })
        .meta({ description: 'Schema for successful response of admin.conversations.unarchive' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
