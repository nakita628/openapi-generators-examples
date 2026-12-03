import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsChannelSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatGetPermalinkRouter = t.router({
  getChatGetPermalink: t.procedure
    .input(v.object({ token: v.string(), channel: v.string(), message_ts: v.string() }))
    .output(
      v.pipe(
        v.strictObject({
          channel: DefsChannelSchema,
          ok: DefsOkTrueSchema,
          permalink: v.pipe(v.string(), v.url()),
        }),
        v.description('Schema for successful response chat.getPermalink'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
