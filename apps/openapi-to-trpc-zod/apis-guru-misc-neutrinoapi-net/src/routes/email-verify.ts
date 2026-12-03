import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmailVerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const emailVerifyRouter = t.router({
  getEmailVerify: t.procedure
    .input(z.object({ email: z.string(), 'fix-typos': z.boolean().default(false).exactOptional() }))
    .output(EmailVerifyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
