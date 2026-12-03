import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteInternational3Schema,
  OBWriteInternationalResponse5Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

export const postInternationalPayments = os
  .route({
    method: 'POST',
    path: '/international-payments',
    tags: ['International Payments'],
    summary: 'Create International Payments',
    successStatus: 201,
    successDescription: 'International Payments Created',
  })
  .input(OBWriteInternational3Schema)
  .output(OBWriteInternationalResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalPaymentsInternationalPaymentId = os
  .route({
    method: 'GET',
    path: '/international-payments/{InternationalPaymentId}',
    tags: ['International Payments'],
    summary: 'Get International Payments',
    successDescription: 'International Payments Read',
  })
  .input(type({ InternationalPaymentId: type('string') }))
  .output(OBWriteInternationalResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalPaymentsInternationalPaymentIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/international-payments/{InternationalPaymentId}/payment-details',
    tags: ['Payment Details'],
    summary: 'Get Payment Details',
    successDescription: 'Payment Details Read',
  })
  .input(type({ InternationalPaymentId: type('string') }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
