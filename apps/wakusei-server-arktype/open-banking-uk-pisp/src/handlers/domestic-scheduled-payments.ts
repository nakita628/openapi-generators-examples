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
    summary: 'Initiate a Domestic Scheduled Payment',
    description: 'Enables a PISP to initiate an already PSU-approved Domestic Scheduled Payment.',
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
    summary: 'Get a Domestic Scheduled Payment',
    description: 'Enables a PISP to retrieve the status of a Domestic Scheduled Payment.',
    successDescription: 'Domestic Scheduled Payments Read',
  })
  .input(type({ DomesticScheduledPaymentId: type('string') }))
  .output(OBWriteDomesticScheduledResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/domestic-scheduled-payments/{DomesticScheduledPaymentId}/payment-details',
    tags: ['Domestic Scheduled Payments'],
    summary: 'Get details of a Domestic Scheduled Payment',
    description:
      'Enables a PISP to retrieve detailed information on the status of a Domestic Scheduled Payment.',
    successDescription: 'Payment Details Read',
  })
  .input(type({ DomesticScheduledPaymentId: type('string') }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
