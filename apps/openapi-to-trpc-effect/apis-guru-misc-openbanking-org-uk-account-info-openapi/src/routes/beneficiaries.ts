import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OBReadBeneficiary5Schema } from '../components'

const t = initTRPC.create()

export const beneficiariesRouter = t.router({
  getBeneficiaries: t.procedure
    .output(Schema.toStandardSchemaV1(OBReadBeneficiary5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
