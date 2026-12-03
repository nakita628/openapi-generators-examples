import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QuotaStatusSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const quotasRouter = t.router({
  getQuotas: t.procedure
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
        result: QuotaStatusSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotas: t.procedure
    .input(
      z.object({
        wait: z.boolean().default(false).exactOptional(),
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether the limits below are enforced.' })
          .exactOptional(),
        max_resident_memory_percent: z
          .int()
          .min(1)
          .max(100)
          .nullable()
          .meta({
            description:
              'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
          })
          .exactOptional(),
        max_disk_usage_percent: z
          .int()
          .min(1)
          .max(100)
          .nullable()
          .meta({
            description:
              'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
          })
          .exactOptional(),
        release_margin_percent: z
          .int()
          .min(0)
          .max(100)
          .nullable()
          .meta({
            description:
              'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
          })
          .exactOptional(),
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
