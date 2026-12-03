import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CcrGetAutoFollowPatternAutoFollowPatternSchema,
  CcrStatsAutoFollowStatsSchema,
  CcrStatsFollowStatsSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesByteSizeSchema,
  TypesDurationSchema,
  TypesIndexPatternSchema,
  TypesIndexPatternsSchema,
  TypesNameSchema,
} from '../components'

export const getCcrAutoFollowName = os
  .route({
    method: 'GET',
    path: '/_ccr/auto_follow/{name}',
    tags: ['ccr'],
    summary: 'Get auto-follow patterns',
    description:
      'Get cross-cluster replication auto-follow patterns.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
  })
  .input(
    z.object({
      name: TypesNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.object({ patterns: z.array(CcrGetAutoFollowPatternAutoFollowPatternSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCcrAutoFollowName = os
  .route({
    method: 'PUT',
    path: '/_ccr/auto_follow/{name}',
    tags: ['ccr'],
    summary: 'Create or update auto-follow patterns',
    description:
      'Create a collection of cross-cluster replication auto-follow patterns for a remote cluster.\nNewly created indices on the remote cluster that match any of the patterns are automatically configured as follower indices.\nIndices on the remote cluster that were created before the auto-follow pattern was created will not be auto-followed even if they match the pattern.\n\nThis API can also be used to update auto-follow patterns.\nNOTE: Follower indices that were configured automatically before updating an auto-follow pattern will remain unchanged even if they do not match against the new patterns.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
  })
  .input(
    z.object({
      name: TypesNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      remote_cluster: z
        .string()
        .meta({
          description: 'The remote cluster containing the leader indices to match against.',
        }),
      follow_index_pattern: TypesIndexPatternSchema.meta({
        description:
          'The name of follower index. The template {{leader_index}} can be used to derive the name of the follower index from the name of the leader index. When following a data stream, use {{leader_index}}; CCR does not support changes to the names of a follower data stream’s backing indices.',
      }).exactOptional(),
      leader_index_patterns: TypesIndexPatternsSchema.meta({
        description:
          'An array of simple index patterns to match against indices in the remote cluster specified by the remote_cluster field.',
      }).exactOptional(),
      leader_index_exclusion_patterns: TypesIndexPatternsSchema.meta({
        description:
          'An array of simple index patterns that can be used to exclude indices from being auto-followed. Indices in the remote cluster whose names are matching one or more leader_index_patterns and one or more leader_index_exclusion_patterns won’t be followed.',
      }).exactOptional(),
      max_outstanding_read_requests: z
        .number()
        .default(12)
        .meta({
          description: 'The maximum number of outstanding reads requests from the remote cluster.',
        })
        .exactOptional(),
      settings: z
        .record(z.string(), z.object({}))
        .meta({
          description:
            'Settings to override from the leader index. Note that certain settings can not be overrode (e.g., index.number_of_shards).',
        })
        .exactOptional(),
      max_outstanding_write_requests: z
        .number()
        .default(9)
        .meta({
          description: 'The maximum number of outstanding reads requests from the remote cluster.',
        })
        .exactOptional(),
      read_poll_timeout: TypesDurationSchema.default('1m')
        .meta({
          description:
            'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index. When the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics. Then the follower will immediately attempt to read from the leader again.',
        })
        .exactOptional(),
      max_read_request_operation_count: z
        .number()
        .default(5120)
        .meta({
          description: 'The maximum number of operations to pull per read from the remote cluster.',
        })
        .exactOptional(),
      max_read_request_size: TypesByteSizeSchema.default('32mb')
        .meta({
          description:
            'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
        })
        .exactOptional(),
      max_retry_delay: TypesDurationSchema.default('500ms')
        .meta({
          description:
            'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when retrying.',
        })
        .exactOptional(),
      max_write_buffer_count: z
        .number()
        .default(2147483647)
        .meta({
          description:
            'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the number of queued operations goes below the limit.',
        })
        .exactOptional(),
      max_write_buffer_size: TypesByteSizeSchema.default('512mb')
        .meta({
          description:
            'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the total bytes of queued operations goes below the limit.',
        })
        .exactOptional(),
      max_write_request_operation_count: z
        .number()
        .default(5120)
        .meta({
          description:
            'The maximum number of operations per bulk write request executed on the follower.',
        })
        .exactOptional(),
      max_write_request_size: TypesByteSizeSchema.default('9223372036854775807b')
        .meta({
          description:
            'The maximum total bytes of operations per bulk write request executed on the follower.',
        })
        .exactOptional(),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCcrAutoFollowName = os
  .route({
    method: 'DELETE',
    path: '/_ccr/auto_follow/{name}',
    tags: ['ccr'],
    summary: 'Delete auto-follow patterns',
    description:
      'Delete a collection of cross-cluster replication auto-follow patterns.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
  })
  .input(
    z.object({
      name: TypesNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCcrAutoFollow = os
  .route({
    method: 'GET',
    path: '/_ccr/auto_follow',
    tags: ['ccr'],
    summary: 'Get auto-follow patterns',
    description:
      'Get cross-cluster replication auto-follow patterns.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
  })
  .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
  .output(z.object({ patterns: z.array(CcrGetAutoFollowPatternAutoFollowPatternSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCcrAutoFollowNamePause = os
  .route({
    method: 'POST',
    path: '/_ccr/auto_follow/{name}/pause',
    tags: ['ccr'],
    summary: 'Pause an auto-follow pattern',
    description:
      'Pause a cross-cluster replication auto-follow pattern.\nWhen the API returns, the auto-follow pattern is inactive.\nNew indices that are created on the remote cluster and match the auto-follow patterns are ignored.\n\nYou can resume auto-following with the resume auto-follow pattern API.\nWhen it resumes, the auto-follow pattern is active again and automatically configures follower indices for newly created indices on the remote cluster that match its patterns.\nRemote indices that were created while the pattern was paused will also be followed, unless they have been deleted or closed in the interim.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
  })
  .input(
    z.object({
      name: TypesNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCcrAutoFollowNameResume = os
  .route({
    method: 'POST',
    path: '/_ccr/auto_follow/{name}/resume',
    tags: ['ccr'],
    summary: 'Resume an auto-follow pattern',
    description:
      'Resume a cross-cluster replication auto-follow pattern that was paused.\nThe auto-follow pattern will resume configuring following indices for newly created indices that match its patterns on the remote cluster.\nRemote indices created while the pattern was paused will also be followed unless they have been deleted or closed in the interim.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
  })
  .input(
    z.object({
      name: TypesNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCcrStats = os
  .route({
    method: 'GET',
    path: '/_ccr/stats',
    tags: ['ccr'],
    summary: 'Get cross-cluster replication stats',
    description:
      'This API returns stats about auto-following and the same shard-level stats as the get follower stats API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(
    z.object({
      auto_follow_stats: CcrStatsAutoFollowStatsSchema.meta({
        description: 'Statistics for the auto-follow coordinator.',
      }),
      follow_stats: CcrStatsFollowStatsSchema.meta({
        description: 'Shard-level statistics for follower indices.',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
