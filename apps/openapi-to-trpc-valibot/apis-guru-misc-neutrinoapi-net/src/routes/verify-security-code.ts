import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VerifySecurityCodeResponseSchema } from '../components'

const t = initTRPC.create()

export const verifySecurityCodeRouter = t.router({
  getVerifySecurityCode: t.procedure
    .input(v.object({ 'security-code': v.string(), 'limit-by': v.optional(v.string()) }))
    .output(VerifySecurityCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
