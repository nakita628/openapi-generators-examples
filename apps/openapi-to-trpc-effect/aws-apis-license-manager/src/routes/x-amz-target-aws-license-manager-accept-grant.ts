import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AcceptGrantRequestSchema, AcceptGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerAcceptGrantRouter = t.router({
  postXAmzTargetAWSLicenseManagerAcceptGrant: t.procedure
    .input(Schema.toStandardSchemaV1(AcceptGrantRequestSchema))
    .output(Schema.toStandardSchemaV1(AcceptGrantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
