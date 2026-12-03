import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.string().regex(/^.*$/).min(1).max(1000),
        fields: z.string().regex(/^.*$/).min(1).max(1000).exactOptional(),
        page: z.int().min(0).max(1000).default(1).exactOptional(),
        page_size: z.int().min(0).max(1000).exactOptional(),
        total_required: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PayoutBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPayoutsItemPayoutItemId: t.procedure
    .input(z.object({ payout_item_id: z.string().regex(/^.*$/).min(1).max(32) }))
    .output(PayoutItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentsPayoutsItemPayoutItemIdCancel: t.procedure
    .input(z.object({ payout_item_id: z.string().regex(/^.*$/).min(1).max(32) }))
    .output(PayoutItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
