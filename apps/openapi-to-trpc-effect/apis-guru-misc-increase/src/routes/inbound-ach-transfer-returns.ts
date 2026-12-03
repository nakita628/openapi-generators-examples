import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAnAchReturnParametersSchema,
  InboundAchTransferReturnListSchema,
  InboundAchTransferReturnSchema,
} from '../components'

const t = initTRPC.create()

export const inboundAchTransferReturnsRouter = t.router({
  getInboundAchTransferReturns: t.procedure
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
    .output(Schema.toStandardSchemaV1(InboundAchTransferReturnListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundAchTransferReturns: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnAchReturnParametersSchema))
    .output(Schema.toStandardSchemaV1(InboundAchTransferReturnSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundAchTransferReturnsInboundAchTransferReturnId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_ach_transfer_return_id: Schema.String.annotate({
            description: 'The identifier of the Inbound ACH Transfer Return to retrieve.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboundAchTransferReturnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
