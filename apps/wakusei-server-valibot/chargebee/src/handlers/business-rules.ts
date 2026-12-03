import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApplyRuleSchema, BusinessRuleSchema } from '../components'

export const postBusinessRulesApplyRules = os
  .route({
    method: 'POST',
    path: '/business_rules/apply_rules',
    tags: ['business_rules'],
    summary: 'Apply business rules',
    description:
      'Evaluates business rules against a context that you supply. You can evaluate a single rule using `rule_id`, every rule in a ruleset using `ruleset_id`, or an ad hoc expression using `structured_expression`. Set `evaluate` to `true` to return only the evaluation result without running the actions configured on the rules.\n\nThese three parameters are independent of one another rather than alternatives. Passing more than one evaluates each of them in the same request and returns the results together, so a request carrying both `rule_id` and `ruleset_id` evaluates that rule and that ruleset.\n\nThe response returns one entry in `apply_rule.rules[]` for each rule that was evaluated, carrying the `evaluation_result` of its expression, the `actions` that the result triggered, and an `error_message` when the rule could not be evaluated. The entry for an ad hoc `structured_expression` carries only `evaluation_result`, because there is no stored rule to describe.  \n\n### Prerequisites \\& Constraints\n\n* Business rules must be enabled for the site.\n* A rule referenced by `rule_id` must be released and `active`, and a ruleset referenced by `ruleset_id` must be `active`.  \n\n### Use Cases\n\nEvaluate a single rule  \nPass `rule_id` along with the `context`. The latest released version of that rule is evaluated on its own.  \nEvaluate a group of rules together  \nPass `ruleset_id` along with the `context`. The rules in the ruleset are evaluated in their priority order, and the ruleset `execute_mode` decides whether evaluation stops early and which results are returned.  \nTest an expression before saving it  \nPass `structured_expression` and the `context` you want to test it against, with `evaluate` set to `true`. This evaluates the expression without creating a rule and without executing any actions.\n',
  })
  .output(
    v.pipe(
      v.object({
        apply_rule: v.pipe(
          ApplyRuleSchema,
          v.description(
            "The outcome of the evaluation. It echoes back the `context` you passed and carries one entry in `rules[]` for each rule that was evaluated.\n\nEach entry in `rules[]` holds the following.\n\n* `id` and `version`: the rule that was evaluated, and the released version that was used.\n* `name` and `description`: carried over from the rule.\n* `evaluation_result`: `true` when the rule expression matched the context, and `false` when it did not.\n* `actions`: the actions produced when `evaluation_result` is `true`, each carrying its `type`, the `action_template_id` of the template it was built from, and that template's parameters in `input`. It is absent for a rule that did not match. See [Actions](/docs/api/business_rules#actions) for what each template returns.\n* `error_message`: the reason a rule could not be evaluated, such as an operator used on a field of another type. It is returned when `skip_failed_rules` is `true`.\n\nWhen you pass `ruleset_id`, which of the evaluated rules appear in `rules[]` depends on the `execute_mode` of the [ruleset](/docs/api/business_rulesets). See [Evaluation results](/docs/api/business_rules#evaluation-results) for an annotated response, and [Context](/docs/api/business_rules#context) for the fields the echoed context can carry.\n",
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesBusinessRuleIdDeleteDraft = os
  .route({
    method: 'POST',
    path: '/business_rules/{business-rule-id}/delete_draft',
    tags: ['business_rules'],
    summary: 'Delete a business rule draft',
    description:
      'Deletes the draft version of a business rule, permanently discarding every change that has not been released. The released version of the rule is not affected.\n\nUse this operation to abandon a revision you no longer want to release, and to leave the rule serving its released version unchanged.  \n\n### Prerequisites \\& Constraints\n\n* The rule must have a draft, created by [Update a business rule draft](/docs/api/business_rules/update-a-business-rule-draft).  \n\n### Impacts\n\n**Business rule**  \nThe unreleased changes are discarded and the rule no longer has a draft. `latest_version`, `released_at`, `released_by`, and `active` are unchanged, and Chargebee keeps evaluating the released version.\n\nThe next call to [Update a business rule draft](/docs/api/business_rules/update-a-business-rule-draft) starts a fresh draft from the released version.  \n\n### Implementation Notes\n\nReview the draft with [Retrieve a business rule draft](/docs/api/business_rules/retrieve-a-business-rule-draft) before calling this operation, because the unreleased changes cannot be recovered afterwards.\n',
  })
  .input(v.object({ 'business-rule-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_rule: v.pipe(
          BusinessRuleSchema,
          v.description(
            'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesBusinessRuleIdRelease = os
  .route({
    method: 'POST',
    path: '/business_rules/{business-rule-id}/release',
    tags: ['business_rules'],
    summary: 'Release a business rule',
    description:
      'Releases the draft version of a business rule. The draft is promoted to the next version number and becomes the released version that Chargebee evaluates, so `latest_version` is incremented and `released_at` is set. Until you release it, the previously released version stays in effect.\n\nUse this operation to promote a revision you staged with [Update a business rule draft](/docs/api/business_rules/update-a-business-rule-draft).  \n\n### Prerequisites \\& Constraints\n\nThe rule must have a draft, created by [Update a business rule draft](/docs/api/business_rules/update-a-business-rule-draft).  \n\n### Impacts\n\n**Business rule**  \nThe draft becomes the released version of the rule, `latest_version` is incremented, and `released_at` and `released_by` are set. The rule no longer has a draft, and Chargebee starts evaluating the newly released version in place of the previous one. Releasing does not change `active`, so a rule that has not been activated is still not evaluated.\n\nEvery release is a new version, and each [business ruleset](/docs/api/business_rulesets) that contains the rule picks up the newly released version, because a ruleset always evaluates the latest released version of its member rules.  \n\n### Implementation Notes\n\nReview the version you are about to publish with [Retrieve a business rule draft](/docs/api/business_rules/retrieve-a-business-rule-draft) before calling this operation, because releasing cannot be undone and the change takes effect immediately for every ruleset that contains the rule.\n',
  })
  .input(v.object({ 'business-rule-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_rule: v.pipe(
          BusinessRuleSchema,
          v.description(
            'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesBusinessRuleIdActivate = os
  .route({
    method: 'POST',
    path: '/business_rules/{business-rule-id}/activate',
    tags: ['business_rules'],
    summary: 'Activate a business rule',
    description:
      'Activates a business rule by setting its `active` attribute to `true`, so that Chargebee evaluates it.\n\nEvery rule is created inactive, so this is the operation that puts a new rule into effect.  \n\n### Impacts\n\n**Business rule**  \nThe rule `active` attribute is set to `true`. Chargebee evaluates the version in `latest_version`, both when the rule is applied directly and when it is reached through a [business ruleset](/docs/api/business_rulesets) that contains it.\n\nNothing is released. If the rule has a draft, that draft stays unreleased and the version in `latest_version` remains the one evaluated.\n',
  })
  .input(v.object({ 'business-rule-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_rule: v.pipe(
          BusinessRuleSchema,
          v.description(
            'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessRulesBusinessRuleIdDraft = os
  .route({
    method: 'GET',
    path: '/business_rules/{business-rule-id}/draft',
    tags: ['business_rules'],
    summary: 'Retrieve a business rule draft',
    description:
      'Retrieves the draft version of a business rule. The draft holds changes that have not been released yet, so it can differ from the released version returned by [Retrieve a business rule](/docs/api/business_rules/retrieve-a-business-rule).\n\nUse this operation to review a staged change before releasing it.  \n\n### Prerequisites \\& Constraints\n\n* The rule must have a draft. A rule has one only after [Update a business rule draft](/docs/api/business_rules/update-a-business-rule-draft) creates it, so a rule that has never been edited, or whose draft has been released or deleted, has no draft to return.\n',
  })
  .input(v.object({ 'business-rule-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_rule: v.pipe(
          BusinessRuleSchema,
          v.description(
            'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesBusinessRuleIdDraft = os
  .route({
    method: 'POST',
    path: '/business_rules/{business-rule-id}/draft',
    tags: ['business_rules'],
    summary: 'Update a business rule draft',
    description:
      'Updates the draft version of a business rule. The first edit creates a draft from the released version, and every later edit updates that same draft. Changes made to a draft do not affect rule evaluation until the draft is released.\n\nSend the full definition of the rule rather than only the attributes you are changing. The values you pass replace the draft instead of being merged into it, so an attribute you leave out is dropped from the draft rather than carried over.\n\nUse this operation to revise a rule that is already in use. The released version stays in effect while you prepare the next one, which lets you stage a change and review it before it takes effect.  \n\n### Prerequisites \\& Constraints\n\nBusiness rules must be enabled for the site.  \n\n### Impacts\n\n**Business rule**  \nThe draft version of the rule is replaced with the values you pass, and `updated_at` and `updated_by` are set. `latest_version`, `released_at`, `released_by`, and `active` are unchanged, and Chargebee keeps evaluating the released version.  \n\n### Implementation Notes\n\n* Retrieve the current definition before you send this request, so that you can pass it back in full. Use [Retrieve a business rule draft](/docs/api/business_rules/retrieve-a-business-rule-draft) if the rule already has a draft, or [Retrieve a business rule](/docs/api/business_rules/retrieve-a-business-rule) if it does not, which returns the released version the draft will be created from.\n* Call [Release a business rule](/docs/api/business_rules/release-a-business-rule) to promote the draft to the version that Chargebee evaluates, or [Delete a business rule draft](/docs/api/business_rules/delete-a-business-rule-draft) to discard it.\n',
  })
  .input(v.object({ 'business-rule-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_rule: v.pipe(
          BusinessRuleSchema,
          v.description(
            'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesBusinessRuleIdDelete = os
  .route({
    method: 'POST',
    path: '/business_rules/{business-rule-id}/delete',
    tags: ['business_rules'],
    summary: 'Delete a business rule',
    description:
      'Deletes a business rule and removes it from every business ruleset it belongs to. This is a soft delete: the rule is no longer returned by the API or evaluated by Chargebee, but its `id` cannot be reused.  \n\n### Impacts\n\n**Business rule**  \nThe rule is deleted along with its versions, and is no longer returned by [Retrieve a business rule](/docs/api/business_rules/retrieve-a-business-rule) or [List business rules](/docs/api/business_rules/list-business-rules).  \n**Business rulesets**  \nThe rule is removed from every ruleset it belongs to, and is no longer returned by [List rules in a business ruleset](/docs/api/business_rulesets/list-rules-in-a-business-ruleset) for those rulesets. The rulesets themselves and their remaining rules are not affected.  \n\n### Implementation Notes\n\n* Deletion cannot be undone. If you only need to stop the rule being evaluated, use [Deactivate a business rule](/docs/api/business_rules/deactivate-a-business-rule) instead, which keeps the rule and its ruleset memberships intact.\n* Call [List rules in a business ruleset](/docs/api/business_rulesets/list-rules-in-a-business-ruleset) on the rulesets that contain the rule if you need to know which rules are left in them after the deletion.\n',
  })
  .input(v.object({ 'business-rule-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_rule: v.pipe(
          BusinessRuleSchema,
          v.description(
            'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessRulesBusinessRuleIdDeactivate = os
  .route({
    method: 'POST',
    path: '/business_rules/{business-rule-id}/deactivate',
    tags: ['business_rules'],
    summary: 'Deactivate a business rule',
    description:
      'Deactivates a business rule by setting its `active` attribute to `false`. The rule is retained along with its versions and ruleset memberships, but Chargebee stops evaluating it.\n\nUse this operation to switch a rule off temporarily. Because nothing is discarded, you can switch it back on later with [Activate a business rule](/docs/api/business_rules/activate-a-business-rule).  \n\n### Impacts\n\n**Business rule**  \nThe rule `active` attribute is set to `false`. Chargebee stops evaluating the rule, including when it is reached through a [business ruleset](/docs/api/business_rulesets) that contains it. The rule versions and ruleset memberships are retained.  \n\n### Implementation Notes\n\nTo stop evaluating every rule in a ruleset at once, deactivate the ruleset with [Deactivate a business ruleset](/docs/api/business_rulesets/deactivate-a-business-ruleset) instead of deactivating its rules one by one.\n',
  })
  .input(v.object({ 'business-rule-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_rule: v.pipe(
          BusinessRuleSchema,
          v.description(
            'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessRulesBusinessRuleId = os
  .route({
    method: 'GET',
    path: '/business_rules/{business-rule-id}',
    tags: ['business_rules'],
    summary: 'Retrieve a business rule',
    description:
      'Retrieves the released version of the business rule with the specified `id`, which is the version Chargebee evaluates. The response describes the version in `latest_version`.\n\nIf the rule has been edited since that version was released, those changes are held in its draft and are not part of this response. Use [Retrieve a business rule draft](/docs/api/business_rules/retrieve-a-business-rule-draft) to read them.\n',
  })
  .input(v.object({ 'business-rule-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        business_rule: v.pipe(
          BusinessRuleSchema,
          v.description(
            'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessRules = os
  .route({
    method: 'GET',
    path: '/business_rules',
    tags: ['business_rules'],
    summary: 'List business rules',
    description:
      'Returns a list of business rules satisfying all the conditions specified in the filter parameters.\n\nEach rule is returned as its released version. Deleted rules are not returned.\n',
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
      draft: v.optional(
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
                business_rule: v.pipe(
                  BusinessRuleSchema,
                  v.description('Resource object representing business_rule'),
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

export const postBusinessRules = os
  .route({
    method: 'POST',
    path: '/business_rules',
    tags: ['business_rules'],
    summary: 'Create a business rule',
    description:
      'Creates a business rule and releases its first version, so the new rule has `latest_version` set to `1` and `released_at` set. The rule is created inactive: Chargebee does not evaluate it until you call [Activate a business rule](/docs/api/business_rules/activate-a-business-rule).\n\nUse this operation to encode a decision that Chargebee should make repeatedly and consistently, such as the discount to offer on a qualifying quote or the constraint that a quote must satisfy before it is sent to a customer. The condition goes in `structured_expression`, and what should happen when the condition is met goes in `actions_on_success`.  \n\n### Prerequisites \\& Constraints\n\nBusiness rules must be enabled for the site.  \n\n### Impacts\n\n**Business rule**  \nA business rule is created with its first version released, so `latest_version` is `1` and `released_at` and `released_by` are set. The rule is created with `active` set to `false`, so Chargebee does not evaluate it yet.  \n\n### Implementation Notes\n\n* Call [Activate a business rule](/docs/api/business_rules/activate-a-business-rule) to put the new rule into effect. [Release a business rule](/docs/api/business_rules/release-a-business-rule) is only needed later, once you have edited the rule and want the resulting draft to take effect.\n* To check an expression against sample data before you store it as a rule, call [Apply business rules](/docs/api/business_rules/apply-business-rules) with `structured_expression` and a `context`, and with `evaluate` set to `true` so that no actions are executed.\n',
  })
  .output(
    v.pipe(
      v.object({
        business_rule: v.pipe(
          BusinessRuleSchema,
          v.description(
            'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
