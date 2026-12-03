import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteFundsConfirmationResponse1Schema,
  OBWriteInternationalScheduledConsent5Schema,
  OBWriteInternationalScheduledConsentResponse6Schema,
} from '../components'

export const postInternationalScheduledPaymentConsents = os
  .route({
    method: 'POST',
    path: '/international-scheduled-payment-consents',
    tags: ['International Scheduled Payments Consents'],
    summary: 'Create an International Scheduled Payment Consent',
    description:
      'Enables a PISP to register an intent to initiate an International Scheduled Payment.',
    successStatus: 201,
    successDescription: 'International Scheduled Payment Consents Created',
  })
  .input(OBWriteInternationalScheduledConsent5Schema)
  .output(OBWriteInternationalScheduledConsentResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalScheduledPaymentConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/international-scheduled-payment-consents/{ConsentId}',
    tags: ['International Scheduled Payments Consents'],
    summary: 'Get an International Scheduled Payment Consent',
    description:
      'Enables a PISP to retrieve the status of an intent to initiate an International Scheduled Payment.',
    successDescription: 'International Scheduled Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteInternationalScheduledConsentResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalScheduledPaymentConsentsConsentIdFundsConfirmation = os
  .route({
    method: 'GET',
    path: '/international-scheduled-payment-consents/{ConsentId}/funds-confirmation',
    tags: ['International Scheduled Payments Consents'],
    summary: 'Confirm Funds Availability for an International Scheduled Payment',
    description:
      'Enables a PISP to check whether a PSU has sufficient available funds for an International Scheduled Payment.',
    successDescription: 'International Scheduled Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteFundsConfirmationResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
