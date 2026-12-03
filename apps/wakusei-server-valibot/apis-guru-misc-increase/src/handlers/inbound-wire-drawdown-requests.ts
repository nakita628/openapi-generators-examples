import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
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
    v.object({
      inbound_wire_drawdown_request_id: v.pipe(
        v.string(),
        v.description('The identifier of the Inbound Wire Drawdown Request to retrieve.'),
      ),
    }),
  )
  .output(InboundWireDrawdownRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
