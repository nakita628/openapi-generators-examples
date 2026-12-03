import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLicenseConversionTaskRequestSchema,
  GetLicenseConversionTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetLicenseConversionTaskRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetLicenseConversionTask: t.procedure
    .input(Schema.toStandardSchemaV1(GetLicenseConversionTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLicenseConversionTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
