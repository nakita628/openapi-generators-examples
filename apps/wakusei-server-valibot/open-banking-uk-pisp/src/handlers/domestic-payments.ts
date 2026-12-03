import { os } from '@orpc/server'
import * as v from 'valibot'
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
    summary: 'Initiate a Domestic Payment',
    description: 'Enables a PISP to initiate an already PSU-approved Domestic Payment.',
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
    summary: 'Get a Domestic Payment',
    description: 'Enables a PISP to retrieve the status of a Domestic Payment.',
    successDescription: 'Domestic Payments Read',
  })
  .input(v.object({ DomesticPaymentId: v.string() }))
  .output(OBWriteDomesticResponse5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticPaymentsDomesticPaymentIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/domestic-payments/{DomesticPaymentId}/payment-details',
    tags: ['Domestic Payments'],
    summary: 'Get details of a Domestic Payment',
    description:
      'Enables a PISP to retrieve detailed information on the status of a Domestic Payment.',
    successDescription: 'Payment Details Read',
  })
  .input(v.object({ DomesticPaymentId: v.string() }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
