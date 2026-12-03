import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OBFundsConfirmation1Schema, OBFundsConfirmationResponse1Schema } from '../components'

const t = initTRPC.create()

export const fundsConfirmationsRouter = t.router({
  postFundsConfirmations: t.procedure
    .input(Schema.toStandardSchemaV1(OBFundsConfirmation1Schema))
    .output(Schema.toStandardSchemaV1(OBFundsConfirmationResponse1Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
