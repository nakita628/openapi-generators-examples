import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
} from '../components'

export const getPrepaidBalance = os
  .route({
    method: 'GET',
    path: '/prepaid/balance',
    tags: ['Prepaid'],
    summary: "Get your subscription's current prepaid balance.",
    successDescription: 'Success',
  })
  .output(PrepaidBalanceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrepaidSettings = os
  .route({
    method: 'GET',
    path: '/prepaid/settings',
    tags: ['Prepaid'],
    summary: "Get your subscription's current prepaid settings.",
    successDescription: 'Success',
  })
  .output(PrepaidSettingsInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPrepaidSettings = os
  .route({
    method: 'PUT',
    path: '/prepaid/settings',
    tags: ['Prepaid'],
    summary: "Update your subscription's current prepaid settings.",
    successDescription: 'Success',
  })
  .input(PrepaidSettingsInfoSchema)
  .output(PrepaidSettingsInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrepaidTransactions = os
  .route({
    method: 'GET',
    path: '/prepaid/transactions',
    tags: ['Prepaid'],
    summary: "Get your subscription's prepaid transactions.",
    successDescription: 'Success',
  })
  .output(type(PrepaidTransactionInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
