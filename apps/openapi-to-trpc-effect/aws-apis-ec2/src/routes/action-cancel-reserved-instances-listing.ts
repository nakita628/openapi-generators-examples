import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCancelReservedInstancesListingRouter = t.router({
  getActionCancelReservedInstancesListing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReservedInstancesListingId: Schema.String,
          Action: Schema.Literal('CancelReservedInstancesListing'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelReservedInstancesListing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CancelReservedInstancesListing'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
