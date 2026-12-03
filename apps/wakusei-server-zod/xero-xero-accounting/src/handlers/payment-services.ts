import { os } from '@orpc/server'
import { PaymentServicesSchema } from '../components'

export const getPaymentServices = os
  .route({
    method: 'GET',
    path: '/PaymentServices',
    tags: ['Accounting'],
    summary: 'Retrieves payment services',
    successDescription:
      'Success - return response of type PaymentServices array for all PaymentService',
  })
  .output(PaymentServicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaymentServices = os
  .route({
    method: 'PUT',
    path: '/PaymentServices',
    tags: ['Accounting'],
    summary: 'Creates a payment service',
    successDescription:
      'Success - return response of type PaymentServices array for newly created PaymentService',
  })
  .input(PaymentServicesSchema)
  .output(PaymentServicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
