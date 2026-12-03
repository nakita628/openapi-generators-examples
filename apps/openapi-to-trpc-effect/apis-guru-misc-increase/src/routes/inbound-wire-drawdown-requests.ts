import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InboundWireDrawdownRequestListSchema,
  InboundWireDrawdownRequestSchema,
} from '../components'

const t = initTRPC.create()

export const inboundWireDrawdownRequestsRouter = t.router({
  getInboundWireDrawdownRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboundWireDrawdownRequestListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundWireDrawdownRequestsInboundWireDrawdownRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_wire_drawdown_request_id: Schema.String.annotate({
            description: 'The identifier of the Inbound Wire Drawdown Request to retrieve.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboundWireDrawdownRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
