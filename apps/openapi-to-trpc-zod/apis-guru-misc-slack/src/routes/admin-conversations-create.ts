import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsCreateRouter = t.router({
  postAdminConversationsCreate: t.procedure
    .output(
      z
        .strictObject({ channel_id: DefsChannelIdSchema.exactOptional(), ok: DefsOkTrueSchema })
        .meta({ description: 'Schema for successful response of admin.conversations.create' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
