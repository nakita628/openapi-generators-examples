import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionPurchaseReservedNodeOfferingRouter = t.router({
  getActionPurchaseReservedNodeOffering: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReservedNodeOfferingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          NodeCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('PurchaseReservedNodeOffering'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedNodeOffering: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PurchaseReservedNodeOffering'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
