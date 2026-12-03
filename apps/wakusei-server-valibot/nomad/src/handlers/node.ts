import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nodeId: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(NodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeNodeIdAllocations = os
  .route({ method: 'GET', path: '/node/{nodeId}/allocations', tags: ['Nodes'] })
  .input(
    v.object({
      nodeId: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(v.array(AllocationListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodeNodeIdDrain = os
  .route({ method: 'POST', path: '/node/{nodeId}/drain', tags: ['Nodes'] })
  .input(
    v.object({
      nodeId: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      DrainSpec: v.optional(DrainSpecSchema),
      MarkEligible: v.optional(v.boolean()),
      Meta: v.optional(v.record(v.string(), v.string())),
      NodeID: v.optional(v.string()),
    }),
  )
  .output(NodeDrainUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodeNodeIdEligibility = os
  .route({ method: 'POST', path: '/node/{nodeId}/eligibility', tags: ['Nodes'] })
  .input(
    v.object({
      nodeId: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      Eligibility: v.optional(v.string()),
      NodeID: v.optional(v.string()),
    }),
  )
  .output(NodeEligibilityUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodeNodeIdPurge = os
  .route({ method: 'POST', path: '/node/{nodeId}/purge', tags: ['Nodes'] })
  .input(
    v.object({
      nodeId: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(NodePurgeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
