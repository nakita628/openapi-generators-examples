import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmailValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const emailValidateRouter = t.router({
  getEmailValidate: t.procedure
    .input(z.object({ email: z.string(), 'fix-typos': z.boolean().default(false).exactOptional() }))
    .output(EmailValidateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
