import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsUnarchiveRouter = t.router({
  postConversationsUnarchive: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema })
        .meta({
          description: 'Schema for successful response from conversations.unarchive method',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
