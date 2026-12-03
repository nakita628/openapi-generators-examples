import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      service_id: z.string().exactOptional(),
      'service_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'team_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'actions[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.enum(['suppress', 'severity', 'priority']))
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(25)
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      recommended_rules: z.array(RecommendedRuleSchema).exactOptional(),
      next_cursor: z
        .string()
        .nullable()
        .meta({
          description:
            'Cursor to retrieve the next page of results. Null if there are no more results.',
        })
        .exactOptional(),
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
      z.object({
        service_id: z.string(),
        recommendation_id: z.string(),
        decision: z.object({
          feedback: z
            .enum(['positive', 'negative'])
            .meta({
              description:
                'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
            }),
        }),
      }),
    )
    .output(z.object({ status: z.literal('ok').exactOptional() }))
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
  .input(z.object({ service_id: z.string(), recommendation_id: z.string() }))
  .output(z.object({ status: z.literal('ok').exactOptional() }))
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
  .input(z.object({ service_id: z.string(), rule_id: z.string() }))
  .output(z.object({ status: z.literal('ok').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
