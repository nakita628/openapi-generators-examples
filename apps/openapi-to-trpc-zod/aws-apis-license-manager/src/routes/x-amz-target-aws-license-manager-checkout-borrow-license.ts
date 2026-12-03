import { initTRPC, TRPCError } from '@trpc/server'
import {
  CheckoutBorrowLicenseRequestSchema,
  CheckoutBorrowLicenseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCheckoutBorrowLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerCheckoutBorrowLicense: t.procedure
    .input(CheckoutBorrowLicenseRequestSchema)
    .output(CheckoutBorrowLicenseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
