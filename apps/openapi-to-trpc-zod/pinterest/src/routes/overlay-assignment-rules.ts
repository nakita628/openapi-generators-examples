import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OverlayAssignmentRuleCreateSchema,
  OverlayAssignmentRuleFiltersUpdateSchema,
  OverlayAssignmentRuleSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

const t = initTRPC.create()

export const overlayAssignmentRulesRouter = t.router({
  getOverlayAssignmentRules: t.procedure.output(z.array(OverlayAssignmentRuleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOverlayAssignmentRules: t.procedure
    .input(OverlayAssignmentRuleCreateSchema)
    .output(OverlayAssignmentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOverlayAssignmentRulesId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(OverlayAssignmentRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOverlayAssignmentRulesId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(OverlayAssignmentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOverlayAssignmentRulesId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        filters: OverlayAssignmentRuleFiltersUpdateSchema.meta({
          description:
            'Filter criteria used to determine which products should receive the overlays.',
          examples: [{ any_of: [{ ITEM_ID: { values: ['SKU-1001', 'SKU-1002'] } }] }],
        }).exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({
            description: 'Name of the overlay assignment rule. Max length 100 characters.',
            examples: ['Summer Sale Rule'],
          })
          .exactOptional(),
        overlay_ids: z
          .array(PinterestLibIntegerFormatTypeSchema)
          .meta({
            description:
              "List of overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by Pinterest's internal IDs.\nEach ID should be a string-formatted integer.\nReference one overlay per rule.",
            examples: [['123456']],
          })
          .exactOptional(),
        user_overlay_ids: z
          .array(z.string())
          .meta({
            description:
              'List of merchant-provided overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by your own custom IDs.\nReference one overlay per rule.',
            examples: [['summer-sale-01']],
          })
          .exactOptional(),
      }),
    )
    .output(OverlayAssignmentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
