import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PasswordResetSchema } from '../components'

const t = initTRPC.create()

export const passwordResetRouter = t.router({
  postPasswordReset: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), email: z.email() }))
    .output(PasswordResetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
