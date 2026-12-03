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
    tags: ['Domestic Scheduled Payments'],
    summary: 'Create Domestic Scheduled Payment Consents',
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
    tags: ['Domestic Scheduled Payments'],
    summary: 'Get Domestic Scheduled Payment Consents',
    successDescription: 'Domestic Scheduled Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteDomesticScheduledConsentResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
