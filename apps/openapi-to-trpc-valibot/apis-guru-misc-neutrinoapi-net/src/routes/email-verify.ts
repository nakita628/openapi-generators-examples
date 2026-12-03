import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmailVerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const emailVerifyRouter = t.router({
  getEmailVerify: t.procedure
    .input(v.object({ email: v.string(), 'fix-typos': v.optional(v.boolean(), false) }))
    .output(EmailVerifyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
