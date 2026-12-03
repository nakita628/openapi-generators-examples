import { os } from '@orpc/server'
import * as v from 'valibot'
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
    summary: 'Create International Standing Orders',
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
    summary: 'Get International Standing Orders',
    successDescription: 'International Standing Orders Read',
  })
  .input(v.object({ InternationalStandingOrderPaymentId: v.string() }))
  .output(OBWriteInternationalStandingOrderResponse7Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/international-standing-orders/{InternationalStandingOrderPaymentId}/payment-details',
    tags: ['Payment Details'],
    summary: 'Get Payment Details',
    successDescription: 'Payment Details Read',
  })
  .input(v.object({ InternationalStandingOrderPaymentId: v.string() }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
