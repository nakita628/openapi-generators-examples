import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CheckoutBorrowLicenseRequestSchema,
  CheckoutBorrowLicenseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCheckoutBorrowLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerCheckoutBorrowLicense: t.procedure
    .input(Schema.toStandardSchemaV1(CheckoutBorrowLicenseRequestSchema))
    .output(Schema.toStandardSchemaV1(CheckoutBorrowLicenseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
