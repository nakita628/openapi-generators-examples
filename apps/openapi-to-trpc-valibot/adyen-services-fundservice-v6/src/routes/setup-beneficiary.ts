import { initTRPC, TRPCError } from '@trpc/server'
import { SetupBeneficiaryRequestSchema, SetupBeneficiaryResponseSchema } from '../components'

const t = initTRPC.create()

export const setupBeneficiaryRouter = t.router({
  postSetupBeneficiary: t.procedure
    .input(SetupBeneficiaryRequestSchema)
    .output(SetupBeneficiaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
