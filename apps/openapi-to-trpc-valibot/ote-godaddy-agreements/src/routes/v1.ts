import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LegalAgreementSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Agreements: t.procedure
    .input(v.object({ keys: v.array(v.string()) }))
    .output(v.array(LegalAgreementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
