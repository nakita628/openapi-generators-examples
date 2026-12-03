import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getlistenoireRouter = t.router({
  postGetlistenoire: t.procedure
    .input(v.object({ keyid: v.string(), getListeNoire: v.literal('1') }))
    .output(v.file())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
