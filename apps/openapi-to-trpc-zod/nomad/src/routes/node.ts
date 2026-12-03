import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AllocationListStubSchema,
  DrainSpecSchema,
  NodeDrainUpdateResponseSchema,
  NodeEligibilityUpdateResponseSchema,
  NodePurgeResponseSchema,
  NodeSchema,
} from '../components'

const t = initTRPC.create()

export const nodeRouter = t.router({
  getNodeNodeId: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        nodeId: z.string(),
      }),
    )
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeNodeIdAllocations: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        nodeId: z.string(),
      }),
    )
    .output(z.array(AllocationListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodeNodeIdDrain: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        nodeId: z.string(),
        DrainSpec: DrainSpecSchema.exactOptional(),
        MarkEligible: z.boolean().exactOptional(),
        Meta: z.record(z.string(), z.string()).exactOptional(),
        NodeID: z.string().exactOptional(),
      }),
    )
    .output(NodeDrainUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodeNodeIdEligibility: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        nodeId: z.string(),
        Eligibility: z.string().exactOptional(),
        NodeID: z.string().exactOptional(),
      }),
    )
    .output(NodeEligibilityUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodeNodeIdPurge: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        nodeId: z.string(),
      }),
    )
    .output(NodePurgeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
