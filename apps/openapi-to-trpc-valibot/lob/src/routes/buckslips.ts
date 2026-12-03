import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckslips: t.procedure.input(BuckslipEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBuckslipsBuckslipId: t.procedure
    .input(v.object({ buckslip_id: BuckslipIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuckslipsBuckslipId: t.procedure
    .input(v.object({ buckslip_id: BuckslipIdSchema }))
    .output(BuckslipDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBuckslipsBuckslipId: t.procedure
    .input(
      v.object({
        buckslip_id: BuckslipIdSchema,
        description: v.optional(BuckslipDescriptionSchema),
        auto_reorder: v.optional(v.pipe(v.boolean(), v.description('Allows for auto reordering'))),
        reorder_quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(5000), v.maxValue(10000000)),
            v.description(
              'The quantity of items to be reordered (only required when auto_reorder is true).',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuckslipsBuckslipIdOrders: t.procedure
    .input(
      v.object({
        buckslip_id: BuckslipIdSchema,
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckslipsBuckslipIdOrders: t.procedure
    .input(
      v.object({
        buckslip_id: BuckslipIdSchema,
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(5000), v.maxValue(10000000)),
          v.description('The quantity of buckslips in the order (minimum 5,000).'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
