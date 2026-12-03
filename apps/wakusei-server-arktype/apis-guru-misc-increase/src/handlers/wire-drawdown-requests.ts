import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateAWireDrawdownRequestParametersSchema,
  WireDrawdownRequestListSchema,
  WireDrawdownRequestSchema,
} from '../components'

export const getWireDrawdownRequests = os
  .route({
    method: 'GET',
    path: '/wire_drawdown_requests',
    summary: 'List Wire Drawdown Requests',
    successDescription: 'Wire Drawdown Request List',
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
  .output(WireDrawdownRequestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWireDrawdownRequests = os
  .route({
    method: 'POST',
    path: '/wire_drawdown_requests',
    summary: 'Create a Wire Drawdown Request',
    successDescription: 'Wire Drawdown Request',
  })
  .input(CreateAWireDrawdownRequestParametersSchema)
  .output(WireDrawdownRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWireDrawdownRequestsWireDrawdownRequestId = os
  .route({
    method: 'GET',
    path: '/wire_drawdown_requests/{wire_drawdown_request_id}',
    summary: 'Retrieve a Wire Drawdown Request',
    successDescription: 'Wire Drawdown Request',
  })
  .input(
    type({
      wire_drawdown_request_id: type('string').describe(
        'The identifier of the Wire Drawdown Request to retrieve.',
      ),
    }),
  )
  .output(WireDrawdownRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
