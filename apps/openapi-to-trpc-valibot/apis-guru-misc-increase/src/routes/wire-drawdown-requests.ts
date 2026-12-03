import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateAWireDrawdownRequestParametersSchema,
  WireDrawdownRequestListSchema,
  WireDrawdownRequestSchema,
} from '../components'

const t = initTRPC.create()

export const wireDrawdownRequestsRouter = t.router({
  getWireDrawdownRequests: t.procedure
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
    .output(WireDrawdownRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWireDrawdownRequests: t.procedure
    .input(CreateAWireDrawdownRequestParametersSchema)
    .output(WireDrawdownRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWireDrawdownRequestsWireDrawdownRequestId: t.procedure
    .input(
      v.object({
        wire_drawdown_request_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Drawdown Request to retrieve.'),
        ),
      }),
    )
    .output(WireDrawdownRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
