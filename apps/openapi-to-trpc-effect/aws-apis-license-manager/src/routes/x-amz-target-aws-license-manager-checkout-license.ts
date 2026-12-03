import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CheckoutLicenseRequestSchema, CheckoutLicenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCheckoutLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerCheckoutLicense: t.procedure
    .input(Schema.toStandardSchemaV1(CheckoutLicenseRequestSchema))
    .output(Schema.toStandardSchemaV1(CheckoutLicenseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
