import { initTRPC, TRPCError } from '@trpc/server'
import { ValidateShopperIdRequestSchema, ValidateShopperIdResponseSchema } from '../components'

const t = initTRPC.create()

export const validateShopperIdRouter = t.router({
  postValidateShopperId: t.procedure
    .input(ValidateShopperIdRequestSchema)
    .output(ValidateShopperIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
