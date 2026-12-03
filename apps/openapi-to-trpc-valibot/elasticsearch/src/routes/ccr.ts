import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const ccrRouter = t.router({
  getCcrAutoFollowName: t.procedure
    .input(
      v.object({ name: TypesNameSchema, master_timeout: v.optional(TypesDurationSchema, '30s') }),
    )
    .output(v.object({ patterns: v.array(CcrGetAutoFollowPatternAutoFollowPatternSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCcrAutoFollowName: t.procedure
    .input(
      v.object({
        name: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        remote_cluster: v.pipe(
          v.string(),
          v.description('The remote cluster containing the leader indices to match against.'),
        ),
        follow_index_pattern: v.optional(
          v.pipe(
            TypesIndexPatternSchema,
            v.description(
              'The name of follower index. The template {{leader_index}} can be used to derive the name of the follower index from the name of the leader index. When following a data stream, use {{leader_index}}; CCR does not support changes to the names of a follower data stream’s backing indices.',
            ),
          ),
        ),
        leader_index_patterns: v.optional(
          v.pipe(
            TypesIndexPatternsSchema,
            v.description(
              'An array of simple index patterns to match against indices in the remote cluster specified by the remote_cluster field.',
            ),
          ),
        ),
        leader_index_exclusion_patterns: v.optional(
          v.pipe(
            TypesIndexPatternsSchema,
            v.description(
              'An array of simple index patterns that can be used to exclude indices from being auto-followed. Indices in the remote cluster whose names are matching one or more leader_index_patterns and one or more leader_index_exclusion_patterns won’t be followed.',
            ),
          ),
        ),
        max_outstanding_read_requests: v.pipe(
          v.optional(v.number(), 12),
          v.description(
            'The maximum number of outstanding reads requests from the remote cluster.',
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Settings to override from the leader index. Note that certain settings can not be overrode (e.g., index.number_of_shards).',
            ),
          ),
        ),
        max_outstanding_write_requests: v.pipe(
          v.optional(v.number(), 9),
          v.description(
            'The maximum number of outstanding reads requests from the remote cluster.',
          ),
        ),
        read_poll_timeout: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index. When the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics. Then the follower will immediately attempt to read from the leader again.',
          ),
        ),
        max_read_request_operation_count: v.pipe(
          v.optional(v.number(), 5120),
          v.description(
            'The maximum number of operations to pull per read from the remote cluster.',
          ),
        ),
        max_read_request_size: v.pipe(
          v.optional(TypesByteSizeSchema, '32mb'),
          v.description(
            'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
          ),
        ),
        max_retry_delay: v.pipe(
          v.optional(TypesDurationSchema, '500ms'),
          v.description(
            'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when retrying.',
          ),
        ),
        max_write_buffer_count: v.pipe(
          v.optional(v.number(), 2147483647),
          v.description(
            'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the number of queued operations goes below the limit.',
          ),
        ),
        max_write_buffer_size: v.pipe(
          v.optional(TypesByteSizeSchema, '512mb'),
          v.description(
            'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the total bytes of queued operations goes below the limit.',
          ),
        ),
        max_write_request_operation_count: v.pipe(
          v.optional(v.number(), 5120),
          v.description(
            'The maximum number of operations per bulk write request executed on the follower.',
          ),
        ),
        max_write_request_size: v.pipe(
          v.optional(TypesByteSizeSchema, '9223372036854775807b'),
          v.description(
            'The maximum total bytes of operations per bulk write request executed on the follower.',
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCcrAutoFollowName: t.procedure
    .input(
      v.object({ name: TypesNameSchema, master_timeout: v.optional(TypesDurationSchema, '30s') }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCcrAutoFollow: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(v.object({ patterns: v.array(CcrGetAutoFollowPatternAutoFollowPatternSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCcrAutoFollowNamePause: t.procedure
    .input(
      v.object({ name: TypesNameSchema, master_timeout: v.optional(TypesDurationSchema, '30s') }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCcrAutoFollowNameResume: t.procedure
    .input(
      v.object({ name: TypesNameSchema, master_timeout: v.optional(TypesDurationSchema, '30s') }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCcrStats: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        auto_follow_stats: v.pipe(
          CcrStatsAutoFollowStatsSchema,
          v.description('Statistics for the auto-follow coordinator.'),
        ),
        follow_stats: v.pipe(
          CcrStatsFollowStatsSchema,
          v.description('Shard-level statistics for follower indices.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
