import { initTRPC, TRPCError } from '@trpc/server'
import { CheckoutLicenseRequestSchema, CheckoutLicenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCheckoutLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerCheckoutLicense: t.procedure
    .input(CheckoutLicenseRequestSchema)
    .output(CheckoutLicenseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
