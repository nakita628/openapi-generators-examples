import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatDeleteScheduledMessageRouter = t.router({
  postChatDeleteScheduledMessage: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema })
        .meta({
          description: 'Schema for successful response from chat.deleteScheduledMessage method',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
