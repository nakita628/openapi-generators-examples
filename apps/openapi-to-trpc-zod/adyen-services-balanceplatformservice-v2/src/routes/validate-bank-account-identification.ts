import { initTRPC, TRPCError } from '@trpc/server'
import { BankAccountIdentificationValidationRequestSchema } from '../components'

const t = initTRPC.create()

export const validateBankAccountIdentificationRouter = t.router({
  postValidateBankAccountIdentification: t.procedure
    .input(BankAccountIdentificationValidationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
