import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OverlayAssignmentRuleCreateSchema,
  OverlayAssignmentRuleFiltersUpdateSchema,
  OverlayAssignmentRuleSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

const t = initTRPC.create()

export const overlayAssignmentRulesRouter = t.router({
  getOverlayAssignmentRules: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OverlayAssignmentRuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOverlayAssignmentRules: t.procedure
    .input(Schema.toStandardSchemaV1(OverlayAssignmentRuleCreateSchema))
    .output(Schema.toStandardSchemaV1(OverlayAssignmentRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOverlayAssignmentRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OverlayAssignmentRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOverlayAssignmentRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OverlayAssignmentRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOverlayAssignmentRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          filters: Schema.optionalKey(
            OverlayAssignmentRuleFiltersUpdateSchema.annotate({
              description:
                'Filter criteria used to determine which products should receive the overlays.',
              jsonSchemaExamples: [{ any_of: [{ ITEM_ID: { values: ['SKU-1001', 'SKU-1002'] } }] }],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description: 'Name of the overlay assignment rule. Max length 100 characters.',
              jsonSchemaExamples: ['Summer Sale Rule'],
            }),
          ),
          overlay_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema).annotate({
              description:
                "List of overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by Pinterest's internal IDs.\nEach ID should be a string-formatted integer.\nReference one overlay per rule.",
              jsonSchemaExamples: [['123456']],
            }),
          ),
          user_overlay_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of merchant-provided overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by your own custom IDs.\nReference one overlay per rule.',
              jsonSchemaExamples: [['summer-sale-01']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OverlayAssignmentRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
