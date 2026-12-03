import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      user_id: type('string'),
      name: type('string'),
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ 'rule_tag?': type('string') }))
  .output(type(AnalyticsRuleSchema).array())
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
  .input(type(AnalyticsRuleCreateSchema).or(type(AnalyticsRuleCreateSchema).array()))
  .output(
    type(AnalyticsRuleSchema).or(
      type(type(AnalyticsRuleSchema).or(type({ 'error?': 'string' }))).array(),
    ),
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
  .input(type({ ruleName: type('string') }))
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
    type({
      ruleName: type('string'),
      'name?': type('string'),
      'type?': AnalyticsRuleTypeSchema,
      'collection?': type('string').describe(
        "Required when creating the rule. Can't be changed on an existing rule.",
      ),
      'event_type?': type('string').describe(
        "Required when creating the rule. Can't be changed on an existing rule.",
      ),
      'rule_tag?': type('string'),
      'params?': type({
        'destination_collection?': 'string',
        'limit?': 'number.integer',
        'capture_search_requests?': 'boolean',
        'meta_fields?': 'string[]',
        'expand_query?': 'boolean',
        'counter_field?': 'string',
        'weight?': 'number.integer',
      }),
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
  .input(type({ ruleName: type('string') }))
  .output(AnalyticsRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
