import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdjustmentActionQuerySchema,
  AdjustmentCreateSchema,
  AdjustmentCreditNotePdfSchema,
  AdjustmentSchema,
  AdjustmentStatusQuerySchema,
  DispositionSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const adjustmentsRouter = t.router({
  getAdjustments: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        action: v.optional(v.array(AdjustmentActionQuerySchema)),
        customer_id: v.optional(v.array(v.string())),
        order_by: v.optional(v.string(), 'id[DESC]'),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50)), 10),
        status: v.optional(v.array(AdjustmentStatusQuerySchema)),
        subscription_id: v.optional(v.array(v.string())),
        transaction_id: v.optional(v.array(v.string())),
      }),
    )
    .output(v.object({ data: v.array(AdjustmentSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdjustments: t.procedure
    .input(AdjustmentCreateSchema)
    .output(v.object({ data: AdjustmentSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdjustmentsAdjustmentIdCreditNote: t.procedure
    .input(
      v.object({
        adjustment_id: v.string(),
        disposition: v.optional(DispositionSchema, 'attachment'),
      }),
    )
    .output(v.object({ data: AdjustmentCreditNotePdfSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
