import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  InboundWireDrawdownRequestListSchema,
  InboundWireDrawdownRequestSchema,
} from '../components'

const t = initTRPC.create()

export const inboundWireDrawdownRequestsRouter = t.router({
  getInboundWireDrawdownRequests: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
    )
    .output(InboundWireDrawdownRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundWireDrawdownRequestsInboundWireDrawdownRequestId: t.procedure
    .input(
      v.object({
        inbound_wire_drawdown_request_id: v.pipe(
          v.string(),
          v.description('The identifier of the Inbound Wire Drawdown Request to retrieve.'),
        ),
      }),
    )
    .output(InboundWireDrawdownRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
