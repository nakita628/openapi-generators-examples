import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nodeId: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(NodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeNodeIdAllocations = os
  .route({ method: 'GET', path: '/node/{nodeId}/allocations', tags: ['Nodes'] })
  .input(
    z.object({
      nodeId: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(AllocationListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodeNodeIdDrain = os
  .route({ method: 'POST', path: '/node/{nodeId}/drain', tags: ['Nodes'] })
  .input(
    z.object({
      nodeId: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      DrainSpec: DrainSpecSchema.exactOptional(),
      MarkEligible: z.boolean().exactOptional(),
      Meta: z.record(z.string(), z.string()).exactOptional(),
      NodeID: z.string().exactOptional(),
    }),
  )
  .output(NodeDrainUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodeNodeIdEligibility = os
  .route({ method: 'POST', path: '/node/{nodeId}/eligibility', tags: ['Nodes'] })
  .input(
    z.object({
      nodeId: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      Eligibility: z.string().exactOptional(),
      NodeID: z.string().exactOptional(),
    }),
  )
  .output(NodeEligibilityUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodeNodeIdPurge = os
  .route({ method: 'POST', path: '/node/{nodeId}/purge', tags: ['Nodes'] })
  .input(
    z.object({
      nodeId: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(NodePurgeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
