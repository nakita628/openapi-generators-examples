import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PasswordChangeSchema } from '../components'

const t = initTRPC.create()

export const passwordChangeRouter = t.router({
  postPasswordChange: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        new_password1: v.string(),
        new_password2: v.string(),
        old_password: v.string(),
      }),
    )
    .output(PasswordChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
