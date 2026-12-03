import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getlistenoireRouter = t.router({
  postGetlistenoire: t.procedure
    .input(z.object({ keyid: z.string(), getListeNoire: z.literal('1') }))
    .output(z.file())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
