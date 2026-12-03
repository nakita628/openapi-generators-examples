import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatMeMessageRouter = t.router({
  postChatMeMessage: t.procedure
    .output(
      z
        .strictObject({
          channel: DefsChannelSchema.exactOptional(),
          ok: DefsOkTrueSchema,
          ts: DefsTsSchema.exactOptional(),
        })
        .meta({ description: 'Schema for successful response from chat.meMessage method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
