import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PasswordChangeSchema } from '../components'

const t = initTRPC.create()

export const passwordChangeRouter = t.router({
  postPasswordChange: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        new_password1: z.string(),
        new_password2: z.string(),
        old_password: z.string(),
      }),
    )
    .output(PasswordChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
