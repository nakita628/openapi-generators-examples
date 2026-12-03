import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmailValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const emailValidateRouter = t.router({
  getEmailValidate: t.procedure
    .input(v.object({ email: v.string(), 'fix-typos': v.optional(v.boolean(), false) }))
    .output(EmailValidateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
