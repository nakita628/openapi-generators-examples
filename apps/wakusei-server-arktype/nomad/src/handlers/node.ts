import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AllocationListStubSchema,
  DrainSpecSchema,
  NodeDrainUpdateResponseSchema,
  NodeEligibilityUpdateResponseSchema,
  NodePurgeResponseSchema,
  NodeSchema,
} from '../components'

export const getNodeNodeId = os
  .route({ method: 'GET', path: '/node/{nodeId}', tags: ['Nodes'] })
  .input(
    type({
      nodeId: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(NodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeNodeIdAllocations = os
  .route({ method: 'GET', path: '/node/{nodeId}/allocations', tags: ['Nodes'] })
  .input(
    type({
      nodeId: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(type(AllocationListStubSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodeNodeIdDrain = os
  .route({ method: 'POST', path: '/node/{nodeId}/drain', tags: ['Nodes'] })
  .input(
    type({
      nodeId: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
      'DrainSpec?': DrainSpecSchema,
      'MarkEligible?': type('boolean'),
      'Meta?': type({ '[string]': 'string' }),
      'NodeID?': type('string'),
    }),
  )
  .output(NodeDrainUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodeNodeIdEligibility = os
  .route({ method: 'POST', path: '/node/{nodeId}/eligibility', tags: ['Nodes'] })
  .input(
    type({
      nodeId: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
      'Eligibility?': type('string'),
      'NodeID?': type('string'),
    }),
  )
  .output(NodeEligibilityUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodeNodeIdPurge = os
  .route({ method: 'POST', path: '/node/{nodeId}/purge', tags: ['Nodes'] })
  .input(
    type({
      nodeId: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(NodePurgeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
