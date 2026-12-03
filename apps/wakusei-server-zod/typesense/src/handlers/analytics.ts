import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      user_id: z.string(),
      name: z.string(),
      n: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ rule_tag: z.string().exactOptional() }))
  .output(z.array(AnalyticsRuleSchema))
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
  .input(z.xor([AnalyticsRuleCreateSchema, z.array(AnalyticsRuleCreateSchema)]))
  .output(
    z.xor([
      AnalyticsRuleSchema,
      z.array(z.xor([AnalyticsRuleSchema, z.object({ error: z.string().exactOptional() })])),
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
  .input(z.object({ ruleName: z.string() }))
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
    z.object({
      ruleName: z.string(),
      name: z.string().exactOptional(),
      type: AnalyticsRuleTypeSchema.exactOptional(),
      collection: z
        .string()
        .meta({
          description: "Required when creating the rule. Can't be changed on an existing rule.",
        })
        .exactOptional(),
      event_type: z
        .string()
        .meta({
          description: "Required when creating the rule. Can't be changed on an existing rule.",
        })
        .exactOptional(),
      rule_tag: z.string().exactOptional(),
      params: z
        .object({
          destination_collection: z.string().exactOptional(),
          limit: z.int().exactOptional(),
          capture_search_requests: z.boolean().exactOptional(),
          meta_fields: z.array(z.string()).exactOptional(),
          expand_query: z.boolean().exactOptional(),
          counter_field: z.string().exactOptional(),
          weight: z.int().exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ ruleName: z.string() }))
  .output(AnalyticsRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
