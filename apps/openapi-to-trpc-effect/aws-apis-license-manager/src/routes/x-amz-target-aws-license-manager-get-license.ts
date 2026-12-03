import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLicenseRequestSchema, GetLicenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetLicense: t.procedure
    .input(Schema.toStandardSchemaV1(GetLicenseRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLicenseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
