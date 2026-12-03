import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatDeleteRouter = t.router({
  postChatDelete: t.procedure
    .output(
      z
        .strictObject({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, ts: DefsTsSchema })
        .meta({ description: 'Schema for successful response of chat.delete method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
