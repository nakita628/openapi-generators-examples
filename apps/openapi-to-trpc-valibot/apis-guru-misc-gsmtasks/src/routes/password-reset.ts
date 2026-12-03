import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PasswordResetSchema } from '../components'

const t = initTRPC.create()

export const passwordResetRouter = t.router({
  postPasswordReset: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        email: v.pipe(v.string(), v.email()),
      }),
    )
    .output(PasswordResetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
