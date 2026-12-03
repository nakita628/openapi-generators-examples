import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLicenseUsageRequestSchema, GetLicenseUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetLicenseUsageRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetLicenseUsage: t.procedure
    .input(Schema.toStandardSchemaV1(GetLicenseUsageRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLicenseUsageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
