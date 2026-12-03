import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeReservedCacheNodesOfferingsRouter = t.router({
  getActionDescribeReservedCacheNodesOfferings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReservedCacheNodesOfferingId: Schema.optionalKey(Schema.String),
          CacheNodeType: Schema.optionalKey(Schema.String),
          Duration: Schema.optionalKey(Schema.String),
          ProductDescription: Schema.optionalKey(Schema.String),
          OfferingType: Schema.optionalKey(Schema.String),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeReservedCacheNodesOfferings'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedCacheNodesOfferings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeReservedCacheNodesOfferings'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
