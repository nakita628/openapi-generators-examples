import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'service_id?': type('string'),
      'service_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'team_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'actions[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'suppress' | 'severity' | 'priority'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({
      'recommended_rules?': type(RecommendedRuleSchema).array(),
      'next_cursor?': type('string | null').describe(
        'Cursor to retrieve the next page of results. Null if there are no more results.',
      ),
    }),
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
      type({
        service_id: type('string'),
        recommendation_id: type('string'),
        decision: type({
          feedback: type("'positive' | 'negative'").describe(
            'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
          ),
        }),
      }),
    )
    .output(type({ 'status?': "'ok'" }))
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
  .input(type({ service_id: type('string'), recommendation_id: type('string') }))
  .output(type({ 'status?': "'ok'" }))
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
  .input(type({ service_id: type('string'), rule_id: type('string') }))
  .output(type({ 'status?': "'ok'" }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
