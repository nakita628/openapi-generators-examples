import { os } from '@orpc/server'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

export const getPaymentmethod = os
  .route({
    method: 'GET',
    path: '/paymentmethod',
    tags: ['Payment Method'],
    summary: 'List Payment Methods',
    description: 'Return a list of all Payment Methods for the current Vendor',
    successDescription: 'Successful request',
  })
  .output(type(NetlicensingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentmethodPaymentMethodNumber = os
  .route({
    method: 'GET',
    path: '/paymentmethod/{paymentMethodNumber}',
    tags: ['Payment Method'],
    summary: 'Get Payment Method',
    description: "Return a Payment Method info by 'paymentMethodNumber'",
    successDescription: 'Successful request',
  })
  .input(type({ paymentMethodNumber: type('string') }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentmethodPaymentMethodNumber = os
  .route({
    method: 'POST',
    path: '/paymentmethod/{paymentMethodNumber}',
    tags: ['Payment Method'],
    summary: 'Update Payment Method',
    description:
      'Sets the provided properties to a Payment Method. Return an updated Payment Method',
    successDescription: 'Successful request',
  })
  .input(type({ paymentMethodNumber: type('string') }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
