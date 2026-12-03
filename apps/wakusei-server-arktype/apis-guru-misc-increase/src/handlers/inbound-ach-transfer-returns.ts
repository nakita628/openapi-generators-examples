import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateAnAchReturnParametersSchema,
  InboundAchTransferReturnListSchema,
  InboundAchTransferReturnSchema,
} from '../components'

export const getInboundAchTransferReturns = os
  .route({
    method: 'GET',
    path: '/inbound_ach_transfer_returns',
    summary: 'List Inbound ACH Transfer Returns',
    successDescription: 'Inbound ACH Transfer Return List',
  })
  .input(
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
    }),
  )
  .output(InboundAchTransferReturnListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboundAchTransferReturns = os
  .route({
    method: 'POST',
    path: '/inbound_ach_transfer_returns',
    summary: 'Create an ACH Return',
    successDescription: 'Inbound ACH Transfer Return',
  })
  .input(CreateAnAchReturnParametersSchema)
  .output(InboundAchTransferReturnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboundAchTransferReturnsInboundAchTransferReturnId = os
  .route({
    method: 'GET',
    path: '/inbound_ach_transfer_returns/{inbound_ach_transfer_return_id}',
    summary: 'Retrieve an Inbound ACH Transfer Return',
    successDescription: 'Inbound ACH Transfer Return',
  })
  .input(
    type({
      inbound_ach_transfer_return_id: type('string').describe(
        'The identifier of the Inbound ACH Transfer Return to retrieve.',
      ),
    }),
  )
  .output(InboundAchTransferReturnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
