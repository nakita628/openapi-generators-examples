import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatPostEphemeralRouter = t.router({
  postChatPostEphemeral: t.procedure
    .output(
      z
        .strictObject({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema })
        .meta({ description: 'Schema for successful response from chat.postEphemeral method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
