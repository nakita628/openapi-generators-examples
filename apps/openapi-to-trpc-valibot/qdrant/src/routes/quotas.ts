import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { QuotaStatusSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const quotasRouter = t.router({
  getQuotas: t.procedure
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
        result: v.optional(QuotaStatusSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotas: t.procedure
    .input(
      v.object({
        wait: v.optional(v.boolean(), false),
        enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether the limits below are enforced.'),
        ),
        max_resident_memory_percent: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
            v.description(
              'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
            ),
          ),
        ),
        max_disk_usage_percent: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
            v.description(
              'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
            ),
          ),
        ),
        release_margin_percent: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
            v.description(
              'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
            ),
          ),
        ),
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
