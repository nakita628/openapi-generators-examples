import { os } from '@orpc/server'
import * as z from 'zod'
import {
  OverlayAssignmentRuleCreateSchema,
  OverlayAssignmentRuleFiltersUpdateSchema,
  OverlayAssignmentRuleSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const getOverlayAssignmentRules = os
  .route({
    method: 'GET',
    path: '/overlay_assignment_rules',
    tags: ['overlay_assignment_rules'],
    summary: 'Get overlay assignment rules',
    description:
      'Get a list of overlay assignment rules. Overlay assignment rules define which overlays should be applied to catalog products based on filter criteria.',
    successDescription: 'The request has succeeded.',
  })
  .output(z.array(OverlayAssignmentRuleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOverlayAssignmentRules = os
  .route({
    method: 'POST',
    path: '/overlay_assignment_rules',
    tags: ['overlay_assignment_rules'],
    summary: 'Create overlay assignment rule',
    description:
      "Create an overlay assignment rule. Overlay assignment rules define which overlays should be applied to catalog products based on filter criteria. To apply a rule to an ad account's products, create it with the ad account owner's access token.\n\nThis endpoint allows you to:\n- Define filter criteria to match specific products in your catalog\n- Assign an overlay to be applied to those matching products\n- Reference overlays by either merchant-provided IDs or global overlay IDs\n",
    successDescription: 'The request has succeeded.',
  })
  .input(OverlayAssignmentRuleCreateSchema)
  .output(OverlayAssignmentRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOverlayAssignmentRulesId = os
  .route({
    method: 'GET',
    path: '/overlay_assignment_rules/{id}',
    tags: ['overlay_assignment_rules'],
    summary: 'Get overlay assignment rule',
    description:
      'Get an overlay assignment rule by ID. Overlay assignment rules define which overlays should be applied to catalog products based on filter criteria.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(OverlayAssignmentRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOverlayAssignmentRulesId = os
  .route({
    method: 'DELETE',
    path: '/overlay_assignment_rules/{id}',
    tags: ['overlay_assignment_rules'],
    summary: 'Delete overlay assignment rule',
    description:
      'Delete an overlay assignment rule by ID. This will stop applying the specified overlays to matching products.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(OverlayAssignmentRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOverlayAssignmentRulesId = os
  .route({
    method: 'PATCH',
    path: '/overlay_assignment_rules/{id}',
    tags: ['overlay_assignment_rules'],
    summary: 'Update overlay assignment rule',
    description:
      'Update an overlay assignment rule by ID. You can update the name, overlay references, and filter criteria.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
