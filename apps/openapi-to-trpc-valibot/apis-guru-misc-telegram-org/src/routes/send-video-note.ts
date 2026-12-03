import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const sendVideoNoteRouter = t.router({
  postSendVideoNote: t.procedure
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
