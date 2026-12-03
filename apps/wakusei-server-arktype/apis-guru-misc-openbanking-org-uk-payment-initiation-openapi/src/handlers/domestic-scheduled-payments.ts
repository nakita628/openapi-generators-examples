import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteDomesticScheduled2Schema,
  OBWriteDomesticScheduledResponse5Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

export const postDomesticScheduledPayments = os
  .route({
    method: 'POST',
    path: '/domestic-scheduled-payments',
    tags: ['Domestic Scheduled Payments'],
    summary: 'Create Domestic Scheduled Payments',
    successStatus: 201,
    successDescription: 'Domestic Scheduled Payments Created',
  })
  .input(OBWriteDomesticScheduled2Schema)
  .output(OBWriteDomesticScheduledResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticScheduledPaymentsDomesticScheduledPaymentId = os
  .route({
    method: 'GET',
    path: '/domestic-scheduled-payments/{DomesticScheduledPaymentId}',
    tags: ['Domestic Scheduled Payments'],
    summary: 'Get Domestic Scheduled Payments',
    successDescription: 'Domestic Scheduled Payments Read',
  })
  .input(type({ DomesticScheduledPaymentId: type('string') }))
  .output(OBWriteDomesticScheduledResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/domestic-scheduled-payments/{DomesticScheduledPaymentId}/payment-details',
    tags: ['Payment Details'],
    summary: 'Get Payment Details',
    successDescription: 'Payment Details Read',
  })
  .input(type({ DomesticScheduledPaymentId: type('string') }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
