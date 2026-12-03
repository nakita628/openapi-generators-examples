import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLicenseConversionTaskForResourceRequestSchema,
  CreateLicenseConversionTaskForResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResource: t.procedure
    .input(CreateLicenseConversionTaskForResourceRequestSchema)
    .output(CreateLicenseConversionTaskForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
