import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAWireDrawdownRequestParametersSchema,
  WireDrawdownRequestListSchema,
  WireDrawdownRequestSchema,
} from '../components'

const t = initTRPC.create()

export const wireDrawdownRequestsRouter = t.router({
  getWireDrawdownRequests: t.procedure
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
    .output(Schema.toStandardSchemaV1(WireDrawdownRequestListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWireDrawdownRequests: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAWireDrawdownRequestParametersSchema))
    .output(Schema.toStandardSchemaV1(WireDrawdownRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWireDrawdownRequestsWireDrawdownRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wire_drawdown_request_id: Schema.String.annotate({
            description: 'The identifier of the Wire Drawdown Request to retrieve.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WireDrawdownRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
