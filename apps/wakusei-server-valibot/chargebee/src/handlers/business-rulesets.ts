import { os } from '@orpc/server'
import * as v from 'valibot'
import { BusinessRulesetRuleSchema, BusinessRulesetSchema } from '../components'

export const getBusinessRulesetsBusinessRulesetId = os
  .route({
    method: 'GET',
    path: '/business_rulesets/{business-ruleset-id}',
    tags: ['business_rulesets'],
    summary: 'Retrieve a business ruleset',
    description:
      'Retrieves the business ruleset with the specified `id`. To fetch the rules it contains, use [List rules in a business ruleset](/docs/api/business_rulesets/list-rules-in-a-business-ruleset).\n',
  })
  .input(v.object({ 'business-ruleset-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_ruleset: v.pipe(
          BusinessRulesetSchema,
          v.description(
            'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesetsBusinessRulesetId = os
  .route({
    method: 'POST',
    path: '/business_rulesets/{business-ruleset-id}',
    tags: ['business_rulesets'],
    summary: 'Update a business ruleset',
    description:
      'Updates a business ruleset. Passing `rules` replaces the entire membership of the ruleset. To change membership incrementally, use [Add business rules to a ruleset](/docs/api/business_rulesets/add-business-rules-to-a-ruleset) or [Remove business rules from a ruleset](/docs/api/business_rulesets/remove-business-rules-from-a-ruleset) instead.\n\nUse this operation to rename a ruleset, to change the strategy in `execute_mode`, or to set the membership and priorities of the ruleset in one call.  \n\n### Prerequisites \\& Constraints\n\nEach rule referenced in `rules` must already exist.  \n\n### Impacts\n\n**Business ruleset**  \nThe attributes you pass are updated, and `updated_at` and `updated_by` are set. When `rules` is passed, the membership of the ruleset becomes exactly the rules listed: rules that are not in the list are removed from the ruleset, and the priorities of the remaining rules are set from the list.\n\nA rule dropped from the membership this way is not deleted. It remains available to other rulesets and can still be applied on its own.  \n\n### Implementation Notes\n\nRead the current membership with [List rules in a business ruleset](/docs/api/business_rulesets/list-rules-in-a-business-ruleset) before passing `rules`, so that you do not drop a rule you meant to keep.\n',
  })
  .input(v.object({ 'business-ruleset-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_ruleset: v.pipe(
          BusinessRulesetSchema,
          v.description(
            'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesetsBusinessRulesetIdRemoveRules = os
  .route({
    method: 'POST',
    path: '/business_rulesets/{business-ruleset-id}/remove_rules',
    tags: ['business_rulesets'],
    summary: 'Remove business rules from a ruleset',
    description:
      'Removes one or more business rules from a ruleset without changing any of its other attributes. The rules themselves are not deleted and remain available to other rulesets.\n\nUse this operation to take a rule out of a decision while keeping the rule itself, for example when it has been superseded by another rule in the same ruleset.  \n\n### Impacts\n\n**Business ruleset**  \nThe rules are removed from the ruleset and are no longer evaluated when the ruleset is applied, and `updated_at` and `updated_by` are set. The `name`, `description`, `execute_mode`, and `active` attributes of the ruleset are unchanged.  \n\n### Implementation Notes\n\n* The rules are not deleted. They keep their versions and stay available to other rulesets and to [Apply business rules](/docs/api/business_rules/apply-business-rules) with `rule_id`. To delete a rule outright, use [Delete a business rule](/docs/api/business_rules/delete-a-business-rule).\n* To keep a rule in the ruleset but stop evaluating it, use [Deactivate a business rule](/docs/api/business_rules/deactivate-a-business-rule) instead.\n',
  })
  .input(v.object({ 'business-ruleset-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_ruleset: v.pipe(
          BusinessRulesetSchema,
          v.description(
            'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesetsBusinessRulesetIdDelete = os
  .route({
    method: 'POST',
    path: '/business_rulesets/{business-ruleset-id}/delete',
    tags: ['business_rulesets'],
    summary: 'Delete a business ruleset',
    description:
      "Permanently deletes a business ruleset.  \n\n### Prerequisites \\& Constraints\n\n* The business ruleset must not contain any business rules. If it does, [remove the business rules from the ruleset](/docs/api/business_rulesets/remove-business-rules-from-a-ruleset) before deleting it.  \n\n### Impacts\n\n**Business ruleset**  \nChargebee permanently deletes the business ruleset. This operation can't be undone. To stop evaluating a business ruleset without deleting it, use [Deactivate a business ruleset](/docs/api/business_rulesets/deactivate-a-business-ruleset).  \n**Business rules**  \nDeleting a ruleset **does not** delete the business rules associated with it. To delete the business rules, use [Delete a business rule](/docs/api/business_rules/delete-a-business-rule).\n",
  })
  .input(v.object({ 'business-ruleset-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_ruleset: v.pipe(
          BusinessRulesetSchema,
          v.description(
            'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesetsBusinessRulesetIdDeactivate = os
  .route({
    method: 'POST',
    path: '/business_rulesets/{business-ruleset-id}/deactivate',
    tags: ['business_rulesets'],
    summary: 'Deactivate a business ruleset',
    description:
      'Deactivates a business ruleset by setting its `active` attribute to `false`. The ruleset and its rule memberships are retained, but Chargebee stops evaluating it.\n\nUse this operation to switch off a whole group of rules in one call, without changing the rules themselves.  \n\n### Impacts\n\n**Business ruleset**  \nThe ruleset `active` attribute is set to `false` and Chargebee stops evaluating it. The rules it contains and their priorities are retained, and each rule keeps its own `active` value, so a rule that belongs to another `active` ruleset is still evaluated there.  \n\n### Implementation Notes\n\nThe rules in the ruleset are not deactivated. They can still be applied on their own with [Apply business rules](/docs/api/business_rules/apply-business-rules) using `rule_id`. To switch off an individual rule everywhere, use [Deactivate a business rule](/docs/api/business_rules/deactivate-a-business-rule).\n',
  })
  .input(v.object({ 'business-ruleset-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_ruleset: v.pipe(
          BusinessRulesetSchema,
          v.description(
            'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessRulesetsBusinessRulesetIdRules = os
  .route({
    method: 'GET',
    path: '/business_rulesets/{business-ruleset-id}/rules',
    tags: ['business_rulesets'],
    summary: 'List rules in a business ruleset',
    description:
      'Returns the business rules that belong to a ruleset, along with the priority that determines their evaluation order. The results can be filtered by active status and are paginated.\n\nEach entry carries the `rule_id` of the rule and its `priority` within this ruleset. Use `rule_id` with [Retrieve a business rule](/docs/api/business_rules/retrieve-a-business-rule) to read the definition of a rule.  \n\n### Implementation Notes\n\n* Call this operation before passing `rules` to [Update a business ruleset](/docs/api/business_rulesets/update-a-business-ruleset), because that parameter replaces the entire membership of the ruleset.\n',
  })
  .input(
    v.object({
      'business-ruleset-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], deprecated: false, default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      active: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['true'], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        business_ruleset_rule: v.pipe(
          BusinessRulesetRuleSchema,
          v.description(
            "The membership of one rule in the ruleset. It carries `rule_id`, the identifier of the [business rule](/docs/api/business_rules), and `priority`, the number that fixes the position of that rule in the ruleset's evaluation order. Priorities are unique within a ruleset.\n\nThe definition of the rule is not included. Use `rule_id` with [Retrieve a business rule](/docs/api/business_rules/retrieve-a-business-rule) to read its expression and actions.\n",
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessRulesets = os
  .route({
    method: 'GET',
    path: '/business_rulesets',
    tags: ['business_rulesets'],
    summary: 'List business rulesets',
    description:
      'Returns a list of business rulesets satisfying all the conditions specified in the filter parameters. The response describes each ruleset but does not carry its membership; use [List rules in a business ruleset](/docs/api/business_rulesets/list-rules-in-a-business-ruleset) to page through the rules of a particular ruleset.\n',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      active: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['true'], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                business_ruleset: v.pipe(
                  BusinessRulesetSchema,
                  v.description('Resource object representing business_ruleset'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesets = os
  .route({
    method: 'POST',
    path: '/business_rulesets',
    tags: ['business_rulesets'],
    summary: 'Create a business ruleset',
    description:
      'Creates a business ruleset. A ruleset groups business rules so that they can be evaluated together, in the priority order you assign, using the strategy set in `execute_mode`.\n\nUse this operation when a decision is made by several rules that belong together, such as all the checks that a quote must pass or the ladder of discounts that can apply to it. Once the ruleset exists, a single call to [Apply business rules](/docs/api/business_rules/apply-business-rules) with its `ruleset_id` evaluates all of its rules.\n\nPassing `rules` is optional. You can create an empty ruleset and fill it later with [Add business rules to a ruleset](/docs/api/business_rulesets/add-business-rules-to-a-ruleset).  \n\n### Prerequisites \\& Constraints\n\n* Business rules must be enabled for the site.\n* Each rule referenced in `rules` must already exist.  \n\n### Impacts\n\n**Business ruleset**  \nA business ruleset is created with `active` set to `false` and with the rules you passed in `rules` as its membership.\n\nNothing is evaluated yet. A rule is evaluated through a ruleset only when both the ruleset and the rule itself are `active`, so each one has to be activated separately.  \n\n### Implementation Notes\n\n* Create the rules first with [Create a business rule](/docs/api/business_rules/create-a-business-rule), then reference their identifiers in `rules`. A `rule_id` that does not resolve to an existing rule is rejected.\n* Call [Activate a business ruleset](/docs/api/business_rulesets/activate-a-business-ruleset) once the membership is in place, so that Chargebee starts evaluating the ruleset.  \n\n### Use Cases\n\nEvaluate every rule in the group  \nLeave `execute_mode` at its default of `execute_all`, or set it to `execute_all_true` if you only want the rules that matched to be returned. Use this when the rules are independent of one another, such as a set of validations that should all be reported.  \nPick the first rule that matches  \nSet `execute_mode` to `stop_on_first_true` and assign the priorities so that the most specific rule is evaluated first. Evaluation stops at the first rule that matches, which makes the ruleset behave like an ordered list of alternatives.  \nStop at the first failed check  \nSet `execute_mode` to `stop_on_first_false` so that evaluation stops at the first rule that is not satisfied. Use this when later rules only make sense if the earlier ones passed.\n',
  })
  .output(
    v.pipe(
      v.object({
        business_ruleset: v.pipe(
          BusinessRulesetSchema,
          v.description(
            'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesetsBusinessRulesetIdActivate = os
  .route({
    method: 'POST',
    path: '/business_rulesets/{business-ruleset-id}/activate',
    tags: ['business_rulesets'],
    summary: 'Activate a business ruleset',
    description:
      'Activates a business ruleset by setting its `active` attribute to `true`, so that Chargebee evaluates the rules it contains.  \n\n### Impacts\n\n**Business ruleset**  \nThe ruleset `active` attribute is set to `true`. Applying the ruleset with [Apply business rules](/docs/api/business_rules/apply-business-rules) evaluates the rules it contains, in their priority order, following the strategy in `execute_mode`.\n\nActivating the ruleset does not activate its rules. A rule is evaluated through the ruleset only when the rule itself is also `active`.  \n\n### Implementation Notes\n\nCheck the membership with [List rules in a business ruleset](/docs/api/business_rulesets/list-rules-in-a-business-ruleset) before calling this operation, and activate any rule that is still switched off with [Activate a business rule](/docs/api/business_rules/activate-a-business-rule). Otherwise the ruleset goes live evaluating only part of its membership.\n',
  })
  .input(v.object({ 'business-ruleset-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_ruleset: v.pipe(
          BusinessRulesetSchema,
          v.description(
            'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesetsBusinessRulesetIdAddRules = os
  .route({
    method: 'POST',
    path: '/business_rulesets/{business-ruleset-id}/add_rules',
    tags: ['business_rulesets'],
    summary: 'Add business rules to a ruleset',
    description:
      "Adds one or more business rules to a ruleset without changing any of its other attributes. The rules are appended to the end of the ruleset's evaluation order, so you cannot choose their priorities here.\n\nUse this operation to extend a ruleset that is already in use. Unlike [Update a business ruleset](/docs/api/business_rulesets/update-a-business-ruleset), it leaves the rules already in the ruleset in place, so you do not need to resend the whole membership.  \n\n### Prerequisites \\& Constraints\n\n* Each rule referenced in `rules` must already exist, and must not already belong to the ruleset.  \n\n### Impacts\n\n**Business ruleset**  \nThe rules are appended to the end of the ruleset's evaluation order, each given a priority above the highest priority already in use, and `updated_at` and `updated_by` are set. The rules already in the ruleset keep their priorities, and the `name`, `description`, `execute_mode`, and `active` attributes of the ruleset are unchanged.\n\nA rule can belong to more than one ruleset, so adding it here does not remove it from any other ruleset. A rule added to an `active` ruleset is evaluated only once the rule itself is also `active`.  \n\n### Implementation Notes\n\nConfirm the resulting evaluation order with [List rules in a business ruleset](/docs/api/business_rulesets/list-rules-in-a-business-ruleset), because this operation appends rather than inserting at a position you choose. If the new rules need to be evaluated earlier, set every priority explicitly with [Update a business ruleset](/docs/api/business_rulesets/update-a-business-ruleset).\n",
  })
  .input(v.object({ 'business-ruleset-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_ruleset: v.pipe(
          BusinessRulesetSchema,
          v.description(
            'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
