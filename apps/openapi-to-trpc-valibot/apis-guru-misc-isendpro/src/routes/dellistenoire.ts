import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LISTENOIREReponseSchema } from '../components'

const t = initTRPC.create()

export const dellistenoireRouter = t.router({
  postDellistenoire: t.procedure
    .input(v.object({ keyid: v.string(), delListeNoire: v.literal('1'), num: v.string() }))
    .output(LISTENOIREReponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
