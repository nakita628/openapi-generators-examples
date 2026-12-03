import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VerifySecurityCodeResponseSchema } from '../components'

const t = initTRPC.create()

export const verifySecurityCodeRouter = t.router({
  getVerifySecurityCode: t.procedure
    .input(z.object({ 'security-code': z.string(), 'limit-by': z.string().exactOptional() }))
    .output(VerifySecurityCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
