import { os } from '@orpc/server'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

export const getTransaction = os
  .route({
    method: 'GET',
    path: '/transaction',
    tags: ['Transaction'],
    summary: 'List Transactions',
    description: 'Return a list of all Transactions for the current Vendor',
    successDescription: 'Successful request',
  })
  .output(type(NetlicensingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransaction = os
  .route({
    method: 'POST',
    path: '/transaction',
    tags: ['Transaction'],
    summary: 'Create Transaction',
    description: 'Creates a new Transaction',
    successDescription: 'Successful request',
  })
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionTransactionNumber = os
  .route({
    method: 'GET',
    path: '/transaction/{transactionNumber}',
    tags: ['Transaction'],
    summary: 'Get Transaction ',
    description: "Return a Transaction by 'transactionNumber'",
    successDescription: 'Successful request',
  })
  .input(type({ transactionNumber: type('string') }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionTransactionNumber = os
  .route({
    method: 'POST',
    path: '/transaction/{transactionNumber}',
    tags: ['Transaction'],
    summary: 'Update Transaction',
    description: 'Sets the provided properties to a Transaction. Return an updated Transaction',
    successDescription: 'Successful request',
  })
  .input(type({ transactionNumber: type('string') }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
