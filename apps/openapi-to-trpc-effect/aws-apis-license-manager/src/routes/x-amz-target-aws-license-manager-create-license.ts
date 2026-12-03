import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLicenseRequestSchema, CreateLicenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateLicense: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLicenseRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLicenseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
