import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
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
    z.object({
      inbound_wire_drawdown_request_id: z
        .string()
        .meta({ description: 'The identifier of the Inbound Wire Drawdown Request to retrieve.' }),
    }),
  )
  .output(InboundWireDrawdownRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
