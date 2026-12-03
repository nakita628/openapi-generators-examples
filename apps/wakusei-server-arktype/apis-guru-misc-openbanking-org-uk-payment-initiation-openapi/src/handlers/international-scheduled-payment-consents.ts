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
    tags: ['International Scheduled Payments'],
    summary: 'Create International Scheduled Payment Consents',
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
    tags: ['International Scheduled Payments'],
    summary: 'Get International Scheduled Payment Consents',
    successDescription: 'International Scheduled Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteInternationalScheduledConsentResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalScheduledPaymentConsentsConsentIdFundsConfirmation = os
  .route({
    method: 'GET',
    path: '/international-scheduled-payment-consents/{ConsentId}/funds-confirmation',
    tags: ['International Scheduled Payments'],
    summary: 'Get International Scheduled Payment Consents Funds Confirmation',
    successDescription: 'International Scheduled Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteFundsConfirmationResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
