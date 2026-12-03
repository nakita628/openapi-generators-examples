import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsLeaveRouter = t.router({
  postConversationsLeave: t.procedure
    .output(
      z
        .strictObject({ not_in_channel: z.literal(true).exactOptional(), ok: DefsOkTrueSchema })
        .meta({ description: 'Schema for successful response from conversations.leave method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
