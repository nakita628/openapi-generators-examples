import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteFundsConfirmationResponse1Schema,
  OBWriteInternationalConsent5Schema,
  OBWriteInternationalConsentResponse6Schema,
} from '../components'

export const postInternationalPaymentConsents = os
  .route({
    method: 'POST',
    path: '/international-payment-consents',
    tags: ['International Payments'],
    summary: 'Create International Payment Consents',
    successStatus: 201,
    successDescription: 'International Payment Consents Created',
  })
  .input(OBWriteInternationalConsent5Schema)
  .output(OBWriteInternationalConsentResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalPaymentConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/international-payment-consents/{ConsentId}',
    tags: ['International Payments'],
    summary: 'Get International Payment Consents',
    successDescription: 'International Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteInternationalConsentResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalPaymentConsentsConsentIdFundsConfirmation = os
  .route({
    method: 'GET',
    path: '/international-payment-consents/{ConsentId}/funds-confirmation',
    tags: ['International Payments'],
    summary: 'Get International Payment Consents Funds Confirmation',
    successDescription: 'International Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteFundsConfirmationResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
