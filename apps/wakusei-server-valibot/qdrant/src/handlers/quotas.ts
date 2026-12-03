import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
      time: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
      result: v.optional(QuotaStatusSchema),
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
    v.object({
      wait: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether the limits below are enforced.'),
        ),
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
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
      result: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
