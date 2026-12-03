import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLicenseConversionTaskForResourceRequestSchema,
  CreateLicenseConversionTaskForResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResource: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLicenseConversionTaskForResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLicenseConversionTaskForResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
