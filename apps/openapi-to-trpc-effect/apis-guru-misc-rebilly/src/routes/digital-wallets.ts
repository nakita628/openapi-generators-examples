import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DigitalWalletValidationSchema } from '../components'

const t = initTRPC.create()

export const digitalWalletsRouter = t.router({
  postDigitalWalletsValidation: t.procedure
    .input(Schema.toStandardSchemaV1(DigitalWalletValidationSchema))
    .output(Schema.toStandardSchemaV1(DigitalWalletValidationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
