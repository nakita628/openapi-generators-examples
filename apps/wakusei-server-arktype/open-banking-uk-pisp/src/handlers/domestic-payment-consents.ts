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
    tags: ['Domestic Payment Consents'],
    summary: 'Create a Domestic Payment Consent',
    description: 'Enables a PISP to register an intent to initiate a Domestic Payment.',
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
    tags: ['Domestic Payment Consents'],
    summary: 'Get a Domestic Payment Consent',
    description:
      'Enables a PISP to retrieve the status of an intent to initiate a Domestic Payment.',
    successDescription: 'Domestic Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteDomesticConsentResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticPaymentConsentsConsentIdFundsConfirmation = os
  .route({
    method: 'GET',
    path: '/domestic-payment-consents/{ConsentId}/funds-confirmation',
    tags: ['Domestic Payment Consents'],
    summary: 'Confirm availability of funds for a Domestic Payment',
    description:
      'Enables a PISP to check whether a PSU has sufficient available funds for a Domestic Payment.',
    successDescription: 'Domestic Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteFundsConfirmationResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
