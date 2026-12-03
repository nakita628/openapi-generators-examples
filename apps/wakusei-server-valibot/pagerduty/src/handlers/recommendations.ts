import { os } from '@orpc/server'
import * as v from 'valibot'
import { RecommendedRuleSchema } from '../components'

export const getRecommendationsEventOrchestrationsRules = os
  .route({
    method: 'GET',
    path: '/recommendations/event_orchestrations/rules',
    tags: ['Recommendations'],
    summary: 'List recommended rules',
    description:
      "List AI-generated recommended rules available for an account's Service Event Orchestrations.\n\nResults can be filtered by service or team. Use cursor-based pagination to retrieve large result sets.\n\nNote: `service_id` and `service_ids[]` cannot be used together in the same request.\n\nScoped OAuth requires: `recommendations.read`\n",
    successDescription:
      "A list of recommended rules for the account's Service Event Orchestrations.",
  })
  .input(
    v.object({
      service_id: v.optional(v.string()),
      'service_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      'team_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      'actions[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['suppress', 'severity', 'priority'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      cursor: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        recommended_rules: v.array(RecommendedRuleSchema),
        next_cursor: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Cursor to retrieve the next page of results. Null if there are no more results.',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdDismiss =
  os
    .route({
      method: 'POST',
      path: '/recommendations/event_orchestrations/services/{service_id}/rules/{recommendation_id}/dismiss',
      tags: ['Recommendations'],
      summary: 'Dismiss a recommended rule',
      description:
        'Dismiss a recommended rule for a service, recording feedback on whether the recommendation was useful.\n\nScoped OAuth requires: `recommendations.write`\n',
      successDescription: 'Successful response confirming the action was applied.',
    })
    .input(
      v.object({
        service_id: v.string(),
        recommendation_id: v.string(),
        decision: v.object({
          feedback: v.pipe(
            v.picklist(['positive', 'negative']),
            v.description(
              'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
            ),
          ),
        }),
      }),
    )
    .output(v.partial(v.object({ status: v.literal('ok') })))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdAccept = os
  .route({
    method: 'POST',
    path: '/recommendations/event_orchestrations/services/{service_id}/rules/{recommendation_id}/accept',
    tags: ['Recommendations'],
    summary: 'Accept a recommended rule',
    description:
      "Accept a recommended rule and apply it to the service's Event Orchestration.\n\nScoped OAuth requires: `recommendations.write`\n",
    successDescription: 'Successful response confirming the action was applied.',
  })
  .input(v.object({ service_id: v.string(), recommendation_id: v.string() }))
  .output(v.partial(v.object({ status: v.literal('ok') })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRecommendationsEventOrchestrationsServicesServiceIdAcceptedRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/recommendations/event_orchestrations/services/{service_id}/accepted_rules/{rule_id}',
    tags: ['Recommendations'],
    summary: 'Delete an accepted rule',
    description:
      "Remove a previously accepted recommended rule from a service's Event Orchestration.\n\nScoped OAuth requires: `recommendations.write`\n",
    successDescription: 'Successful response confirming the action was applied.',
  })
  .input(v.object({ service_id: v.string(), rule_id: v.string() }))
  .output(v.partial(v.object({ status: v.literal('ok') })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
