import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnalyticsEventCreateResponseSchema,
  AnalyticsEventSchema,
  AnalyticsEventsResponseSchema,
  AnalyticsRuleCreateSchema,
  AnalyticsRuleSchema,
  AnalyticsRuleTypeSchema,
  AnalyticsStatusSchema,
} from '../components'

export const getAnalyticsEvents = os
  .route({
    method: 'GET',
    path: '/analytics/events',
    tags: ['analytics'],
    summary: 'Retrieve analytics events',
    description: 'Retrieve the most recent events for a user and rule.',
    successDescription: 'Events fetched',
  })
  .input(
    v.object({
      user_id: v.string(),
      name: v.string(),
      n: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(AnalyticsEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsEvents = os
  .route({
    method: 'POST',
    path: '/analytics/events',
    tags: ['analytics'],
    summary: 'Create an analytics event',
    description:
      'Submit a single analytics event. The event must correspond to an existing analytics rule by name.',
    successDescription: 'Analytics event successfully created',
  })
  .input(AnalyticsEventSchema)
  .output(AnalyticsEventCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsFlush = os
  .route({
    method: 'POST',
    path: '/analytics/flush',
    tags: ['analytics'],
    summary: 'Flush in-memory analytics to disk',
    description: 'Triggers a flush of analytics data to persistent storage.',
    successDescription: 'Flush triggered',
  })
  .output(AnalyticsEventCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsStatus = os
  .route({
    method: 'GET',
    path: '/analytics/status',
    tags: ['analytics'],
    summary: 'Get analytics subsystem status',
    description: 'Returns sizes of internal analytics buffers and queues.',
    successDescription: 'Status fetched',
  })
  .output(AnalyticsStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsRules = os
  .route({
    method: 'GET',
    path: '/analytics/rules',
    tags: ['analytics'],
    summary: 'Retrieve analytics rules',
    description:
      'Retrieve all analytics rules. Use the optional rule_tag filter to narrow down results.',
    successDescription: 'Analytics rules fetched',
  })
  .input(v.object({ rule_tag: v.optional(v.string()) }))
  .output(v.array(AnalyticsRuleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsRules = os
  .route({
    method: 'POST',
    path: '/analytics/rules',
    tags: ['analytics'],
    summary: 'Create analytics rule(s)',
    description:
      'Create one or more analytics rules. You can send a single rule object or an array of rule objects.',
    successDescription: 'Analytics rule(s) successfully created',
  })
  .input(v.union([AnalyticsRuleCreateSchema, v.array(AnalyticsRuleCreateSchema)]))
  .output(
    v.union([
      AnalyticsRuleSchema,
      v.array(v.union([AnalyticsRuleSchema, v.partial(v.object({ error: v.string() }))])),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsRulesRuleName = os
  .route({
    method: 'GET',
    path: '/analytics/rules/{ruleName}',
    tags: ['analytics'],
    summary: 'Retrieves an analytics rule',
    description: "Retrieve the details of an analytics rule, given it's name",
    successDescription: 'Analytics rule fetched',
  })
  .input(v.object({ ruleName: v.string() }))
  .output(AnalyticsRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnalyticsRulesRuleName = os
  .route({
    method: 'PUT',
    path: '/analytics/rules/{ruleName}',
    tags: ['analytics'],
    summary: 'Upserts an analytics rule',
    description: 'Upserts an analytics rule with the given name.',
    successDescription: 'Analytics rule successfully upserted',
  })
  .input(
    v.object({
      ruleName: v.string(),
      name: v.optional(v.string()),
      type: v.optional(AnalyticsRuleTypeSchema),
      collection: v.optional(
        v.pipe(
          v.string(),
          v.description("Required when creating the rule. Can't be changed on an existing rule."),
        ),
      ),
      event_type: v.optional(
        v.pipe(
          v.string(),
          v.description("Required when creating the rule. Can't be changed on an existing rule."),
        ),
      ),
      rule_tag: v.optional(v.string()),
      params: v.optional(
        v.partial(
          v.object({
            destination_collection: v.string(),
            limit: v.pipe(v.number(), v.integer()),
            capture_search_requests: v.boolean(),
            meta_fields: v.array(v.string()),
            expand_query: v.boolean(),
            counter_field: v.string(),
            weight: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
    }),
  )
  .output(AnalyticsRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnalyticsRulesRuleName = os
  .route({
    method: 'DELETE',
    path: '/analytics/rules/{ruleName}',
    tags: ['analytics'],
    summary: 'Delete an analytics rule',
    description: "Permanently deletes an analytics rule, given it's name",
    successDescription: 'Analytics rule deleted',
  })
  .input(v.object({ ruleName: v.string() }))
  .output(AnalyticsRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
