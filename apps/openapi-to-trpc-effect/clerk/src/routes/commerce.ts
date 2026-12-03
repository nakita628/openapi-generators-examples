import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommerceSubscriptionItemSchema,
  PaginatedCommercePlanResponseSchema,
  PaginatedCommerceSubscriptionItemResponseSchema,
} from '../components'

const t = initTRPC.create()

export const commerceRouter = t.router({
  getCommercePlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginated: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          payer_type: Schema.optionalKey(Schema.Literals(['user', 'org'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedCommercePlanResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommerceSubscriptionItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginated: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'ended', 'past_due', 'upcoming', 'free_trial']),
          ),
          payer_type: Schema.optionalKey(Schema.Literals(['user', 'org'])),
          plan_id: Schema.optionalKey(Schema.String),
          include_free: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          query: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          organization_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedCommerceSubscriptionItemResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommerceSubscriptionItemsSubscriptionItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_item_id: Schema.String,
          end_now: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommerceSubscriptionItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
