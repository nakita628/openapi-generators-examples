import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
      'filter[type]?': type('string'),
      'filter[node]?': type('string'),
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
  .input(type({ subscriptionId: type('string') }))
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
    type({
      subscriptionId: type('string'),
      'uuid?': type('string'),
      'gid?': type('number.integer'),
      'host?': type('string'),
      'port?': type('number.integer'),
      'protocol?': type('string'),
      'path?': type('string'),
      'node?': type('string'),
      'type?': type('string'),
      'ttl?': type('number.integer'),
      'create_date?': type('string'),
      'expire_date?': type('string'),
      'active?': type('number.integer'),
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
  .input(type({ subscriptionId: type('string') }))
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
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
      'search?': type('string'),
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
    type({
      type: type('string'),
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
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
