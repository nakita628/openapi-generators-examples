import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteDomestic2Schema,
  OBWriteDomesticResponse5Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

export const postDomesticPayments = os
  .route({
    method: 'POST',
    path: '/domestic-payments',
    tags: ['Domestic Payments'],
    summary: 'Create Domestic Payments',
    successStatus: 201,
    successDescription: 'Domestic Payments Created',
  })
  .input(OBWriteDomestic2Schema)
  .output(OBWriteDomesticResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticPaymentsDomesticPaymentId = os
  .route({
    method: 'GET',
    path: '/domestic-payments/{DomesticPaymentId}',
    tags: ['Domestic Payments'],
    summary: 'Get Domestic Payments',
    successDescription: 'Domestic Payments Read',
  })
  .input(type({ DomesticPaymentId: type('string') }))
  .output(OBWriteDomesticResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticPaymentsDomesticPaymentIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/domestic-payments/{DomesticPaymentId}/payment-details',
    tags: ['Payment Details'],
    summary: 'Get Payment Details',
    successDescription: 'Payment Details Read',
  })
  .input(type({ DomesticPaymentId: type('string') }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
