import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsChannelSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatGetPermalinkRouter = t.router({
  getChatGetPermalink: t.procedure
    .input(z.object({ token: z.string(), channel: z.string(), message_ts: z.string() }))
    .output(
      z
        .strictObject({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, permalink: z.url() })
        .meta({ description: 'Schema for successful response chat.getPermalink' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
