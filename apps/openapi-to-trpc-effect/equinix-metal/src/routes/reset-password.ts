import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NewPasswordSchema } from '../components'

const t = initTRPC.create()

export const resetPasswordRouter = t.router({
  postResetPassword: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResetPassword: t.procedure
    .output(Schema.toStandardSchemaV1(NewPasswordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
