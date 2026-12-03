import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      wire_drawdown_request_id: v.pipe(
        v.string(),
        v.description('The identifier of the Wire Drawdown Request to retrieve.'),
      ),
    }),
  )
  .output(WireDrawdownRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
