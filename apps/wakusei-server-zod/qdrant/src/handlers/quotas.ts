import { os } from '@orpc/server'
import * as z from 'zod'
import { QuotaStatusSchema, UsageSchema } from '../components'

export const getQuotas = os
  .route({
    method: 'GET',
    path: '/quotas',
    tags: ['Quotas'],
    summary: 'Get global quotas',
    description:
      'Get the cluster-wide resource quota configuration, together with the current utilization it is measured against.\nThe configuration is the same on every peer, but the reported utilization is for the node serving this request only -\nmemory and disk are node-local, so query each peer to see where the whole cluster stands.\n',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotas = os
  .route({
    method: 'PUT',
    path: '/quotas',
    tags: ['Quotas'],
    summary: 'Set global quotas',
    description:
      'Replace the cluster-wide resource quota configuration. The new configuration is propagated to every peer through consensus and persisted, so it survives restarts',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      wait: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
