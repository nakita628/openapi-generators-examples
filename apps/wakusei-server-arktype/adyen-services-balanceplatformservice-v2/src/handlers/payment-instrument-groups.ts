import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PaymentInstrumentGroupInfoSchema,
  PaymentInstrumentGroupSchema,
  TransactionRulesResponseSchema,
} from '../components'

export const postPaymentInstrumentGroups = os
  .route({
    method: 'POST',
    path: '/paymentInstrumentGroups',
    tags: ['Payment instrument groups'],
    summary: 'Create a payment instrument group',
    description:
      'Creates a payment instrument group to associate and group payment instrument resources together. You can apply a transaction rule to a payment instrument group.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(PaymentInstrumentGroupInfoSchema)
  .output(PaymentInstrumentGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentInstrumentGroupsId = os
  .route({
    method: 'GET',
    path: '/paymentInstrumentGroups/{id}',
    tags: ['Payment instrument groups'],
    summary: 'Get a payment instrument group',
    description: 'Returns the details of a payment instrument group.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(type({ id: type('string') }))
  .output(PaymentInstrumentGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentInstrumentGroupsIdTransactionRules = os
  .route({
    method: 'GET',
    path: '/paymentInstrumentGroups/{id}/transactionRules',
    tags: ['Payment instrument groups'],
    summary: 'Get all transaction rules for a payment instrument group',
    description:
      'Returns a list of all the transaction rules associated with a payment instrument group.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(type({ id: type('string') }))
  .output(TransactionRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
