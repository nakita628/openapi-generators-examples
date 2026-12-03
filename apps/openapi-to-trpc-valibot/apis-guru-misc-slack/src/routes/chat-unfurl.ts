import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatUnfurlRouter = t.router({
  postChatUnfurl: t.procedure
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from chat.unfurl method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
