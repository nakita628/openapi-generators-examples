import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGrantRequestSchema, GetGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetGrantRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetGrant: t.procedure
    .input(Schema.toStandardSchemaV1(GetGrantRequestSchema))
    .output(Schema.toStandardSchemaV1(GetGrantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
