import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  InboundWireDrawdownRequestListSchema,
  InboundWireDrawdownRequestSchema,
} from '../components'

export const getInboundWireDrawdownRequests = os
  .route({
    method: 'GET',
    path: '/inbound_wire_drawdown_requests',
    summary: 'List Inbound Wire Drawdown Requests',
    successDescription: 'Inbound Wire Drawdown Request List',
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
  .output(InboundWireDrawdownRequestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboundWireDrawdownRequestsInboundWireDrawdownRequestId = os
  .route({
    method: 'GET',
    path: '/inbound_wire_drawdown_requests/{inbound_wire_drawdown_request_id}',
    summary: 'Retrieve an Inbound Wire Drawdown Request',
    successDescription: 'Inbound Wire Drawdown Request',
  })
  .input(
    type({
      inbound_wire_drawdown_request_id: type('string').describe(
        'The identifier of the Inbound Wire Drawdown Request to retrieve.',
      ),
    }),
  )
  .output(InboundWireDrawdownRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
