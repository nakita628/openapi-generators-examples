import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(OverlayAssignmentRuleSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
