import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  OBWriteDomesticStandingOrder3Schema,
  OBWriteDomesticStandingOrderResponse6Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

export const postDomesticStandingOrders = os
  .route({
    method: 'POST',
    path: '/domestic-standing-orders',
    tags: ['Domestic Standing Orders'],
    summary: 'Submit a Domestic Standing Order',
    description:
      'Enables a PISP to submit a Domestic Standing Order payment under an already PSU-approved Domestic Standing Order arrangement.',
    successStatus: 201,
    successDescription: 'Domestic Standing Orders Created',
  })
  .input(OBWriteDomesticStandingOrder3Schema)
  .output(OBWriteDomesticStandingOrderResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticStandingOrdersDomesticStandingOrderId = os
  .route({
    method: 'GET',
    path: '/domestic-standing-orders/{DomesticStandingOrderId}',
    tags: ['Domestic Standing Orders'],
    summary: 'Get a Domestic Standing Order',
    description: 'Enables a PISP to retrieve the status of a Domestic Standing Order payment.',
    successDescription: 'Domestic Standing Orders Read',
  })
  .input(v.object({ DomesticStandingOrderId: v.string() }))
  .output(OBWriteDomesticStandingOrderResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/domestic-standing-orders/{DomesticStandingOrderId}/payment-details',
    tags: ['Domestic Standing Orders'],
    summary: 'Get details of a Domestic Standing Order Payment',
    description:
      'Enables a PISP to retrieve detailed information on the status of a Domestic Standing Order payment.',
    successDescription: 'Payment Details Read',
  })
  .input(v.object({ DomesticStandingOrderId: v.string() }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
