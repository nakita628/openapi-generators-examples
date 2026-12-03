import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
      'filter[type]': z.string().exactOptional(),
      'filter[node]': z.string().exactOptional(),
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
  .input(z.object({ subscriptionId: z.string() }))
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
    z.object({
      subscriptionId: z.string(),
      uuid: z.string().exactOptional(),
      gid: z.int().exactOptional(),
      host: z.string().exactOptional(),
      port: z.int().exactOptional(),
      protocol: z.string().exactOptional(),
      path: z.string().exactOptional(),
      node: z.string().exactOptional(),
      type: z.string().exactOptional(),
      ttl: z.int().exactOptional(),
      create_date: z.string().exactOptional(),
      expire_date: z.string().exactOptional(),
      active: z.int().exactOptional(),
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
  .input(z.object({ subscriptionId: z.string() }))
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
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      type: z.string(),
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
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
