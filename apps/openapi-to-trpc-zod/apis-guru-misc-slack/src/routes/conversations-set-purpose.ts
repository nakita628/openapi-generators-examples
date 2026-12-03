import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsSetPurposeRouter = t.router({
  postConversationsSetPurpose: t.procedure
    .output(
      z
        .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
        .meta({
          description: 'Schema for successful response from conversations.setPurpose method',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
