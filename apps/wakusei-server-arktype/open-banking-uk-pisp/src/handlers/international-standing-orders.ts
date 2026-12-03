import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteInternationalStandingOrder4Schema,
  OBWriteInternationalStandingOrderResponse7Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

export const postInternationalStandingOrders = os
  .route({
    method: 'POST',
    path: '/international-standing-orders',
    tags: ['International Standing Orders'],
    summary: 'Submit an International Standing Order',
    description:
      'Enables a PISP to submit an International Standing Order payment under an already PSU-approved International Standing Order arrangement.',
    successStatus: 201,
    successDescription: 'International Standing Orders Created',
  })
  .input(OBWriteInternationalStandingOrder4Schema)
  .output(OBWriteInternationalStandingOrderResponse7Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalStandingOrdersInternationalStandingOrderPaymentId = os
  .route({
    method: 'GET',
    path: '/international-standing-orders/{InternationalStandingOrderPaymentId}',
    tags: ['International Standing Orders'],
    summary: 'Get an International Standing Order',
    description:
      'Enables a PISP to retrieve the status of an International Standing Order payment.',
    successDescription: 'International Standing Orders Read',
  })
  .input(type({ InternationalStandingOrderPaymentId: type('string') }))
  .output(OBWriteInternationalStandingOrderResponse7Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/international-standing-orders/{InternationalStandingOrderPaymentId}/payment-details',
    tags: ['International Standing Orders'],
    summary: 'Get details of an International Standing Order Payment',
    description:
      'Enables a PISP to retrieve detailed information on the status of an International Standing Order payment.',
    successDescription: 'Payment Details Read',
  })
  .input(type({ InternationalStandingOrderPaymentId: type('string') }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
