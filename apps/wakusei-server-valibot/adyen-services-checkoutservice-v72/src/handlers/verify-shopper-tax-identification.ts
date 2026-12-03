import { os } from '@orpc/server'
import {
  VerifyShopperTaxIdentificationRequestSchema,
  VerifyShopperTaxIdentificationResponseSchema,
} from '../components'

export const postVerifyShopperTaxIdentification = os
  .route({
    method: 'POST',
    path: '/verifyShopperTaxIdentification',
    tags: ['Utility'],
    summary: "Verify the shopper's tax identification.",
    description:
      "In some countries, collecting and verifying tax information is required for regulatory compliance. Submit the shopper's tax identification for verification; when the verification succeeds, the response returns an opaque token that you submit in /payments.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(VerifyShopperTaxIdentificationRequestSchema)
  .output(VerifyShopperTaxIdentificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
