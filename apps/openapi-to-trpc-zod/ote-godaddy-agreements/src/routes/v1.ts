import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LegalAgreementSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Agreements: t.procedure
    .input(z.object({ keys: z.array(z.string()) }))
    .output(z.array(LegalAgreementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
