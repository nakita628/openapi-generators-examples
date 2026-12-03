import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BuckslipDeletionSchema,
  BuckslipDescriptionSchema,
  BuckslipEditableSchema,
  BuckslipIdSchema,
} from '../components'

const t = initTRPC.create()

export const buckslipsRouter = t.router({
  getBuckslips: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.xor([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckslips: t.procedure.input(BuckslipEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBuckslipsBuckslipId: t.procedure
    .input(z.object({ buckslip_id: BuckslipIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuckslipsBuckslipId: t.procedure
    .input(z.object({ buckslip_id: BuckslipIdSchema }))
    .output(BuckslipDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBuckslipsBuckslipId: t.procedure
    .input(
      z.object({
        buckslip_id: BuckslipIdSchema,
        description: BuckslipDescriptionSchema.exactOptional(),
        auto_reorder: z
          .boolean()
          .meta({ description: 'Allows for auto reordering' })
          .exactOptional(),
        reorder_quantity: z
          .number()
          .min(5000)
          .max(10000000)
          .meta({
            description:
              'The quantity of items to be reordered (only required when auto_reorder is true).',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuckslipsBuckslipIdOrders: t.procedure
    .input(
      z.object({
        buckslip_id: BuckslipIdSchema,
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckslipsBuckslipIdOrders: t.procedure
    .input(
      z.object({
        buckslip_id: BuckslipIdSchema,
        quantity: z
          .int()
          .min(5000)
          .max(10000000)
          .meta({ description: 'The quantity of buckslips in the order (minimum 5,000).' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
