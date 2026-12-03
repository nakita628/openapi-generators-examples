import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NewPasswordSchema } from '../components'

const t = initTRPC.create()

export const resetPasswordRouter = t.router({
  postResetPassword: t.procedure.input(z.object({ email: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteResetPassword: t.procedure.output(NewPasswordSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
