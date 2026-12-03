import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResetPasswordRequestSchema, ResetPasswordResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceResetPasswordRouter = t.router({
  postXAmzTargetWorkMailServiceResetPassword: t.procedure
    .input(Schema.toStandardSchemaV1(ResetPasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(ResetPasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
