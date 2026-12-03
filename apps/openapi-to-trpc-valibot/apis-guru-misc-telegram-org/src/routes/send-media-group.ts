import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const sendMediaGroupRouter = t.router({
  postSendMediaGroup: t.procedure
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(MessageSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
