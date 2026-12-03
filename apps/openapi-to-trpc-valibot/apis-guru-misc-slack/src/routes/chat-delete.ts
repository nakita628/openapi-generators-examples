import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatDeleteRouter = t.router({
  postChatDelete: t.procedure
    .output(
      v.pipe(
        v.strictObject({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, ts: DefsTsSchema }),
        v.description('Schema for successful response of chat.delete method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
