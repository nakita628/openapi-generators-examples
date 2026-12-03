import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RejectGrantRequestSchema, RejectGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerRejectGrantRouter = t.router({
  postXAmzTargetAWSLicenseManagerRejectGrant: t.procedure
    .input(Schema.toStandardSchemaV1(RejectGrantRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectGrantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
