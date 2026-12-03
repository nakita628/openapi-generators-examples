import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AgentSearchRequestSchema,
  AgentSubListResponseSchema,
  AgentSubResponseSchema,
  AgentSubSchema,
  AgentTypeListResponseSchema,
  IdResponseSchema,
} from '../components'

export const getAgentsSubscriptions = os
  .route({
    method: 'GET',
    path: '/agents/subscriptions',
    tags: ['Agents'],
    summary: 'Agent subscriptions',
    successDescription: 'Subscriptions',
  })
  .input(
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
      'filter[type]': v.optional(v.string()),
      'filter[node]': v.optional(v.string()),
    }),
  )
  .output(AgentSubListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentsSubscriptions = os
  .route({
    method: 'POST',
    path: '/agents/subscriptions',
    tags: ['Agents'],
    summary: 'Create agent subscription (admin)',
    successStatus: 201,
  })
  .input(AgentSubSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentsSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/agents/subscriptions/{subscriptionId}',
    tags: ['Agents'],
    summary: 'Agent subscription by ID',
    successDescription: 'Subscription',
  })
  .input(v.object({ subscriptionId: v.string() }))
  .output(AgentSubResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAgentsSubscriptionsSubscriptionId = os
  .route({
    method: 'PUT',
    path: '/agents/subscriptions/{subscriptionId}',
    tags: ['Agents'],
    summary: 'Update agent subscription (admin)',
    successDescription: 'Updated',
  })
  .input(
    v.object({
      subscriptionId: v.string(),
      uuid: v.optional(v.string()),
      gid: v.optional(v.pipe(v.number(), v.integer())),
      host: v.optional(v.string()),
      port: v.optional(v.pipe(v.number(), v.integer())),
      protocol: v.optional(v.string()),
      path: v.optional(v.string()),
      node: v.optional(v.string()),
      type: v.optional(v.string()),
      ttl: v.optional(v.pipe(v.number(), v.integer())),
      create_date: v.optional(v.string()),
      expire_date: v.optional(v.string()),
      active: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgentsSubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/agents/subscriptions/{subscriptionId}',
    tags: ['Agents'],
    summary: 'Delete agent subscription (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(v.object({ subscriptionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentsTypes = os
  .route({
    method: 'GET',
    path: '/agents/types',
    tags: ['Agents'],
    summary: 'Agent types',
    successDescription: 'Types',
  })
  .input(
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
      search: v.optional(v.string()),
    }),
  )
  .output(AgentTypeListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentsTypesType = os
  .route({
    method: 'GET',
    path: '/agents/types/{type}',
    tags: ['Agents'],
    summary: 'Agent subscriptions by type',
    successDescription: 'Subscriptions',
  })
  .input(
    v.object({
      type: v.string(),
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .output(AgentSubListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentsSearch = os
  .route({
    method: 'POST',
    path: '/agents/search',
    tags: ['Agents'],
    summary: 'Search subscriptions',
    successDescription: 'Result',
  })
  .input(AgentSearchRequestSchema)
  .output(AgentSubListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
