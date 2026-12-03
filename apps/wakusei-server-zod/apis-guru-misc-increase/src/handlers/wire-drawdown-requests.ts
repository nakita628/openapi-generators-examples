import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      wire_drawdown_request_id: z
        .string()
        .meta({ description: 'The identifier of the Wire Drawdown Request to retrieve.' }),
    }),
  )
  .output(WireDrawdownRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
