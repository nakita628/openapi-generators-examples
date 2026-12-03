import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreatePayoutRequestSchema,
  PayoutBatchSchema,
  PayoutItemSchema,
  PayoutSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1PaymentsPayouts: t.procedure
    .input(CreatePayoutRequestSchema)
    .output(PayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPayoutsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
        fields: v.optional(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))),
        total_required: v.optional(v.boolean(), false),
      }),
    )
    .output(PayoutBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPayoutsItemPayoutItemId: t.procedure
    .input(
      v.object({
        payout_item_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(1),
          v.maxCodePoints(32),
        ),
      }),
    )
    .output(PayoutItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentsPayoutsItemPayoutItemIdCancel: t.procedure
    .input(
      v.object({
        payout_item_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(1),
          v.maxCodePoints(32),
        ),
      }),
    )
    .output(PayoutItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
