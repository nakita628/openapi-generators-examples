import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, DefsTsSchema } from '../components'

const t = initTRPC.create()

export const chatPostEphemeralRouter = t.router({
  postChatPostEphemeral: t.procedure
    .output(
      v.pipe(
        v.strictObject({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from chat.postEphemeral method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
