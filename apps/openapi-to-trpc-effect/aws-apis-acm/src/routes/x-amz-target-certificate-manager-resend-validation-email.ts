import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResendValidationEmailRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerResendValidationEmailRouter = t.router({
  postXAmzTargetCertificateManagerResendValidationEmail: t.procedure
    .input(Schema.toStandardSchemaV1(ResendValidationEmailRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
