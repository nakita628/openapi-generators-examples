import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteDomesticScheduledConsent4Schema,
  OBWriteDomesticScheduledConsentResponse5Schema,
} from '../components'

export const postDomesticScheduledPaymentConsents = os
  .route({
    method: 'POST',
    path: '/domestic-scheduled-payment-consents',
    tags: ['Domestic Scheduled Payment Consents'],
    summary: 'Create a Domestic Scheduled Payment Consent',
    description: 'Enables a PISP to register an intent to initiate a Domestic Scheduled Payment.',
    successStatus: 201,
    successDescription: 'Domestic Scheduled Payment Consents Created',
  })
  .input(OBWriteDomesticScheduledConsent4Schema)
  .output(OBWriteDomesticScheduledConsentResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticScheduledPaymentConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/domestic-scheduled-payment-consents/{ConsentId}',
    tags: ['Domestic Scheduled Payment Consents'],
    summary: 'Get a Domestic Scheduled Payment Consent',
    description:
      'Enables a PISP to retrieve the status of an intent to initiate a Domestic Scheduled Payment.',
    successDescription: 'Domestic Scheduled Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteDomesticScheduledConsentResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
