import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClusterStatusSchema, DistributedTelemetryDataSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const clusterRouter = t.router({
  getCluster: t.procedure
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: ClusterStatusSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterTelemetry: t.procedure
    .input(
      z.object({
        details_level: z.int().exactOptional(),
        timeout: z.int().min(1).default(60).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: DistributedTelemetryDataSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterRecover: t.procedure
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterPeerPeerId: t.procedure
    .input(
      z.object({
        peer_id: z.int(),
        timeout: z.int().min(1).exactOptional(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
