import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteDomesticConsent4Schema,
  OBWriteDomesticConsentResponse5Schema,
  OBWriteFundsConfirmationResponse1Schema,
} from '../components'

export const postDomesticPaymentConsents = os
  .route({
    method: 'POST',
    path: '/domestic-payment-consents',
    tags: ['Domestic Payments'],
    summary: 'Create Domestic Payment Consents',
    successStatus: 201,
    successDescription: 'Domestic Payment Consents Created',
  })
  .input(OBWriteDomesticConsent4Schema)
  .output(OBWriteDomesticConsentResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticPaymentConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/domestic-payment-consents/{ConsentId}',
    tags: ['Domestic Payments'],
    summary: 'Get Domestic Payment Consents',
    successDescription: 'Domestic Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteDomesticConsentResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticPaymentConsentsConsentIdFundsConfirmation = os
  .route({
    method: 'GET',
    path: '/domestic-payment-consents/{ConsentId}/funds-confirmation',
    tags: ['Domestic Payments'],
    summary: 'Get Domestic Payment Consents Funds Confirmation',
    successDescription: 'Domestic Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteFundsConfirmationResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
