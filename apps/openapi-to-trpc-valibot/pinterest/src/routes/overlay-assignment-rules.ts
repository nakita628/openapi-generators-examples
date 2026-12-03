import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OverlayAssignmentRuleCreateSchema,
  OverlayAssignmentRuleFiltersUpdateSchema,
  OverlayAssignmentRuleSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

const t = initTRPC.create()

export const overlayAssignmentRulesRouter = t.router({
  getOverlayAssignmentRules: t.procedure.output(v.array(OverlayAssignmentRuleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOverlayAssignmentRules: t.procedure
    .input(OverlayAssignmentRuleCreateSchema)
    .output(OverlayAssignmentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOverlayAssignmentRulesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(OverlayAssignmentRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOverlayAssignmentRulesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(OverlayAssignmentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOverlayAssignmentRulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
        filters: v.optional(
          v.pipe(
            OverlayAssignmentRuleFiltersUpdateSchema,
            v.description(
              'Filter criteria used to determine which products should receive the overlays.',
            ),
            v.metadata({
              examples: [{ any_of: [{ ITEM_ID: { values: ['SKU-1001', 'SKU-1002'] } }] }],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('Name of the overlay assignment rule. Max length 100 characters.'),
            v.metadata({ examples: ['Summer Sale Rule'] }),
          ),
        ),
        overlay_ids: v.optional(
          v.pipe(
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.description(
              "List of overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by Pinterest's internal IDs.\nEach ID should be a string-formatted integer.\nReference one overlay per rule.",
            ),
            v.metadata({ examples: [['123456']] }),
          ),
        ),
        user_overlay_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of merchant-provided overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by your own custom IDs.\nReference one overlay per rule.',
            ),
            v.metadata({ examples: [['summer-sale-01']] }),
          ),
        ),
      }),
    )
    .output(OverlayAssignmentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
