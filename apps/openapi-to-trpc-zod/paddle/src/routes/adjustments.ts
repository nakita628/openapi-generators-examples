import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        action: z.array(AdjustmentActionQuerySchema).exactOptional(),
        customer_id: z.array(z.string()).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        per_page: z.int().max(50).default(10).exactOptional(),
        status: z.array(AdjustmentStatusQuerySchema).exactOptional(),
        subscription_id: z.array(z.string()).exactOptional(),
        transaction_id: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(AdjustmentSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdjustments: t.procedure
    .input(AdjustmentCreateSchema)
    .output(z.object({ data: AdjustmentSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdjustmentsAdjustmentIdCreditNote: t.procedure
    .input(
      z.object({
        adjustment_id: z.string(),
        disposition: DispositionSchema.default('attachment').exactOptional(),
      }),
    )
    .output(z.object({ data: AdjustmentCreditNotePdfSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
