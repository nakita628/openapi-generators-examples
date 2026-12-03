import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PasswordResetConfirmSchema } from '../components'

const t = initTRPC.create()

export const passwordResetConfirmRouter = t.router({
  postPasswordResetConfirm: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        new_password1: z.string(),
        new_password2: z.string(),
        token: z.string(),
        uidb64: z.string(),
      }),
    )
    .output(PasswordResetConfirmSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
