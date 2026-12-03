import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLicenseRequestSchema, DeleteLicenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerDeleteLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerDeleteLicense: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLicenseRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLicenseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
