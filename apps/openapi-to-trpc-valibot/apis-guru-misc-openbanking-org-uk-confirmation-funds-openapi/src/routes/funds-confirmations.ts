import { initTRPC, TRPCError } from '@trpc/server'
import { OBFundsConfirmation1Schema, OBFundsConfirmationResponse1Schema } from '../components'

const t = initTRPC.create()

export const fundsConfirmationsRouter = t.router({
  postFundsConfirmations: t.procedure
    .input(OBFundsConfirmation1Schema)
    .output(OBFundsConfirmationResponse1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
