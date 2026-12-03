import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LISTENOIREReponseSchema } from '../components'

const t = initTRPC.create()

export const dellistenoireRouter = t.router({
  postDellistenoire: t.procedure
    .input(z.object({ keyid: z.string(), delListeNoire: z.literal('1'), num: z.string() }))
    .output(LISTENOIREReponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
