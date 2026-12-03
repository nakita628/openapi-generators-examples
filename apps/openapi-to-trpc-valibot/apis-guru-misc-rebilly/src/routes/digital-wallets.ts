import { initTRPC, TRPCError } from '@trpc/server'
import { DigitalWalletValidationSchema } from '../components'

const t = initTRPC.create()

export const digitalWalletsRouter = t.router({
  postDigitalWalletsValidation: t.procedure
    .input(DigitalWalletValidationSchema)
    .output(DigitalWalletValidationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
