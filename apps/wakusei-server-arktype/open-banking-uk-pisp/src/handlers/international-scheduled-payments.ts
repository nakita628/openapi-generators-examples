import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteInternationalScheduled3Schema,
  OBWriteInternationalScheduledResponse6Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

export const postInternationalScheduledPayments = os
  .route({
    method: 'POST',
    path: '/international-scheduled-payments',
    tags: ['International Scheduled Payments'],
    summary: 'Initiate an International Scheduled Payment',
    description:
      'Enables a PISP to initiate an already PSU-approved International Scheduled Payment.',
    successStatus: 201,
    successDescription: 'International Scheduled Payments Created',
  })
  .input(OBWriteInternationalScheduled3Schema)
  .output(OBWriteInternationalScheduledResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalScheduledPaymentsInternationalScheduledPaymentId = os
  .route({
    method: 'GET',
    path: '/international-scheduled-payments/{InternationalScheduledPaymentId}',
    tags: ['International Scheduled Payments'],
    summary: 'Get an International Scheduled Payment',
    description: 'Enables a PISP to retrieve the status of an International Scheduled Payment.',
    successDescription: 'International Scheduled Payments Read',
  })
  .input(type({ InternationalScheduledPaymentId: type('string') }))
  .output(OBWriteInternationalScheduledResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/international-scheduled-payments/{InternationalScheduledPaymentId}/payment-details',
    tags: ['International Scheduled Payments'],
    summary: 'Get details of an International Scheduled Payment',
    description:
      'Enables a PISP to retrieve detailed information on the status of an International Scheduled Payment.',
    successDescription: 'Payment Details Read',
  })
  .input(type({ InternationalScheduledPaymentId: type('string') }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
