import { os } from '@orpc/server'
import { type } from 'arktype'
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
    summary: 'Create Domestic Standing Orders',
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
    summary: 'Get Domestic Standing Orders',
    successDescription: 'Domestic Standing Orders Read',
  })
  .input(type({ DomesticStandingOrderId: type('string') }))
  .output(OBWriteDomesticStandingOrderResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/domestic-standing-orders/{DomesticStandingOrderId}/payment-details',
    tags: ['Payment Details'],
    summary: 'Get Payment Details',
    successDescription: 'Payment Details Read',
  })
  .input(type({ DomesticStandingOrderId: type('string') }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
