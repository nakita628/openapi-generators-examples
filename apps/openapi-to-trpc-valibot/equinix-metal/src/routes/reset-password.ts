import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NewPasswordSchema } from '../components'

const t = initTRPC.create()

export const resetPasswordRouter = t.router({
  postResetPassword: t.procedure.input(v.object({ email: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteResetPassword: t.procedure.output(NewPasswordSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
