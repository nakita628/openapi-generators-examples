import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PasswordResetConfirmSchema } from '../components'

const t = initTRPC.create()

export const passwordResetConfirmRouter = t.router({
  postPasswordResetConfirm: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        new_password1: v.string(),
        new_password2: v.string(),
        token: v.string(),
        uidb64: v.string(),
      }),
    )
    .output(PasswordResetConfirmSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
