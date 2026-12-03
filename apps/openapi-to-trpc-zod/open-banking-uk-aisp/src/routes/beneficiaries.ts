import { initTRPC, TRPCError } from '@trpc/server'
import { OBReadBeneficiary5Schema } from '../components'

const t = initTRPC.create()

export const beneficiariesRouter = t.router({
  getBeneficiaries: t.procedure.output(OBReadBeneficiary5Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
