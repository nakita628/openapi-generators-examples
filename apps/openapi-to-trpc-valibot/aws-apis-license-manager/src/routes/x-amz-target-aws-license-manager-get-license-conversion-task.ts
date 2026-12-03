import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLicenseConversionTaskRequestSchema,
  GetLicenseConversionTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetLicenseConversionTaskRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetLicenseConversionTask: t.procedure
    .input(GetLicenseConversionTaskRequestSchema)
    .output(GetLicenseConversionTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
