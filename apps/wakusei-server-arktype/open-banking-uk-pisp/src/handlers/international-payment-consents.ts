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
    tags: ['International Payment Consents'],
    summary: 'Create an International Payment Consent',
    description: 'Enables a PISP to register an intent to initiate an International Payment.',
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
    tags: ['International Payment Consents'],
    summary: 'Get an International Payment Consent',
    description:
      'Enables a PISP to retrieve the status of an intent to initiate an International Payment.',
    successDescription: 'International Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteInternationalConsentResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalPaymentConsentsConsentIdFundsConfirmation = os
  .route({
    method: 'GET',
    path: '/international-payment-consents/{ConsentId}/funds-confirmation',
    tags: ['International Payment Consents'],
    summary: 'Confirm Funds Availability for an International Payment',
    description:
      'Enables a PISP to check whether a PSU has sufficient available funds for an International Payment.',
    successDescription: 'International Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteFundsConfirmationResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
