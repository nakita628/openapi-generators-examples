import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClusterStatusSchema, DistributedTelemetryDataSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const clusterRouter = t.router({
  getCluster: t.procedure
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(ClusterStatusSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterTelemetry: t.procedure
    .input(
      v.object({
        details_level: v.optional(v.pipe(v.number(), v.integer())),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 60),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(DistributedTelemetryDataSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterRecover: t.procedure
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterPeerPeerId: t.procedure
    .input(
      v.object({
        peer_id: v.pipe(v.number(), v.integer()),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
