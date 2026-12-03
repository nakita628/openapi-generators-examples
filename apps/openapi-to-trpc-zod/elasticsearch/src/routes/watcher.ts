import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesTypesIndexSettingsSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesIdSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNodeStatisticsSchema,
  TypesQueryDslQueryContainerSchema,
  TypesSequenceNumberSchema,
  TypesSortResultsSchema,
  TypesSortSchema,
  TypesTransformContainerSchema,
  TypesVersionNumberSchema,
  WatcherExecuteWatchWatchRecordSchema,
  WatcherStatsWatcherMetricSchema,
  WatcherStatsWatcherNodeStatsSchema,
  WatcherTypesActionExecutionModeSchema,
  WatcherTypesActionSchema,
  WatcherTypesActivationStatusSchema,
  WatcherTypesConditionContainerSchema,
  WatcherTypesInputContainerSchema,
  WatcherTypesQueryWatchSchema,
  WatcherTypesScheduleTriggerEventSchema,
  WatcherTypesSimulatedActionsSchema,
  WatcherTypesTriggerContainerSchema,
  WatcherTypesWatchSchema,
  WatcherTypesWatchStatusSchema,
} from '../components'

const t = initTRPC.create()

export const watcherRouter = t.router({
  putWatcherWatchWatchIdAck: t.procedure
    .input(z.object({ watch_id: TypesNameSchema }))
    .output(z.object({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdAck: t.procedure
    .input(z.object({ watch_id: TypesNameSchema }))
    .output(z.object({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdAckActionId: t.procedure
    .input(z.object({ watch_id: TypesNameSchema, action_id: TypesNamesSchema }))
    .output(z.object({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdAckActionId: t.procedure
    .input(z.object({ watch_id: TypesNameSchema, action_id: TypesNamesSchema }))
    .output(z.object({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdActivate: t.procedure
    .input(z.object({ watch_id: TypesNameSchema }))
    .output(z.object({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdActivate: t.procedure
    .input(z.object({ watch_id: TypesNameSchema }))
    .output(z.object({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdDeactivate: t.procedure
    .input(z.object({ watch_id: TypesNameSchema }))
    .output(z.object({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdDeactivate: t.procedure
    .input(z.object({ watch_id: TypesNameSchema }))
    .output(z.object({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherWatchId: t.procedure
    .input(z.object({ id: TypesNameSchema }))
    .output(
      z.object({
        found: z.boolean(),
        _id: TypesIdSchema,
        status: WatcherTypesWatchStatusSchema.exactOptional(),
        watch: WatcherTypesWatchSchema.exactOptional(),
        _primary_term: z.number().exactOptional(),
        _seq_no: TypesSequenceNumberSchema.exactOptional(),
        _version: TypesVersionNumberSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        active: z.boolean().default(true).exactOptional(),
        if_primary_term: z.number().exactOptional(),
        if_seq_no: TypesSequenceNumberSchema.exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        actions: z
          .record(z.string(), WatcherTypesActionSchema)
          .meta({ description: 'The list of actions that will be run if the condition matches.' })
          .exactOptional(),
        condition: WatcherTypesConditionContainerSchema.meta({
          description: 'The condition that defines if the actions should be run.',
        }).exactOptional(),
        input: WatcherTypesInputContainerSchema.meta({
          description: 'The input that defines the input that loads the data for the watch.',
        }).exactOptional(),
        metadata: TypesMetadataSchema.meta({
          description: 'Metadata JSON that will be copied into the history entries.',
        }).exactOptional(),
        throttle_period: TypesDurationSchema.meta({
          description:
            'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
        }).exactOptional(),
        throttle_period_in_millis: TypesDurationValueUnitMillisSchema.meta({
          description:
            'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
        }).exactOptional(),
        transform: TypesTransformContainerSchema.meta({
          description:
            'The transform that processes the watch payload to prepare it for the watch actions.',
        }).exactOptional(),
        trigger: WatcherTypesTriggerContainerSchema.meta({
          description: 'The trigger that defines when the watch should run.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        created: z.boolean(),
        _id: TypesIdSchema,
        _primary_term: z.number(),
        _seq_no: TypesSequenceNumberSchema,
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        active: z.boolean().default(true).exactOptional(),
        if_primary_term: z.number().exactOptional(),
        if_seq_no: TypesSequenceNumberSchema.exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        actions: z
          .record(z.string(), WatcherTypesActionSchema)
          .meta({ description: 'The list of actions that will be run if the condition matches.' })
          .exactOptional(),
        condition: WatcherTypesConditionContainerSchema.meta({
          description: 'The condition that defines if the actions should be run.',
        }).exactOptional(),
        input: WatcherTypesInputContainerSchema.meta({
          description: 'The input that defines the input that loads the data for the watch.',
        }).exactOptional(),
        metadata: TypesMetadataSchema.meta({
          description: 'Metadata JSON that will be copied into the history entries.',
        }).exactOptional(),
        throttle_period: TypesDurationSchema.meta({
          description:
            'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
        }).exactOptional(),
        throttle_period_in_millis: TypesDurationValueUnitMillisSchema.meta({
          description:
            'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
        }).exactOptional(),
        transform: TypesTransformContainerSchema.meta({
          description:
            'The transform that processes the watch payload to prepare it for the watch actions.',
        }).exactOptional(),
        trigger: WatcherTypesTriggerContainerSchema.meta({
          description: 'The trigger that defines when the watch should run.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        created: z.boolean(),
        _id: TypesIdSchema,
        _primary_term: z.number(),
        _seq_no: TypesSequenceNumberSchema,
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWatcherWatchId: t.procedure
    .input(z.object({ id: TypesNameSchema }))
    .output(
      z.object({ found: z.boolean(), _id: TypesIdSchema, _version: TypesVersionNumberSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchIdExecute: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        debug: z.boolean().default(false).exactOptional(),
        action_modes: z
          .record(z.string(), WatcherTypesActionExecutionModeSchema)
          .meta({
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          })
          .exactOptional(),
        alternative_input: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          })
          .exactOptional(),
        ignore_condition: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        record_execution: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        simulated_actions: WatcherTypesSimulatedActionsSchema.exactOptional(),
        trigger_data: WatcherTypesScheduleTriggerEventSchema.meta({
          description:
            'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        }).exactOptional(),
        watch: WatcherTypesWatchSchema.default('null')
          .meta({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _id: TypesIdSchema.meta({
          description:
            'The watch record identifier as it would be stored in the `.watcher-history` index.',
        }),
        watch_record: WatcherExecuteWatchWatchRecordSchema.meta({
          description:
            'The watch record document as it would be stored in the `.watcher-history` index.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchIdExecute: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        debug: z.boolean().default(false).exactOptional(),
        action_modes: z
          .record(z.string(), WatcherTypesActionExecutionModeSchema)
          .meta({
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          })
          .exactOptional(),
        alternative_input: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          })
          .exactOptional(),
        ignore_condition: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        record_execution: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        simulated_actions: WatcherTypesSimulatedActionsSchema.exactOptional(),
        trigger_data: WatcherTypesScheduleTriggerEventSchema.meta({
          description:
            'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        }).exactOptional(),
        watch: WatcherTypesWatchSchema.default('null')
          .meta({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _id: TypesIdSchema.meta({
          description:
            'The watch record identifier as it would be stored in the `.watcher-history` index.',
        }),
        watch_record: WatcherExecuteWatchWatchRecordSchema.meta({
          description:
            'The watch record document as it would be stored in the `.watcher-history` index.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchExecute: t.procedure
    .input(
      z.object({
        debug: z.boolean().default(false).exactOptional(),
        action_modes: z
          .record(z.string(), WatcherTypesActionExecutionModeSchema)
          .meta({
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          })
          .exactOptional(),
        alternative_input: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          })
          .exactOptional(),
        ignore_condition: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        record_execution: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        simulated_actions: WatcherTypesSimulatedActionsSchema.exactOptional(),
        trigger_data: WatcherTypesScheduleTriggerEventSchema.meta({
          description:
            'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        }).exactOptional(),
        watch: WatcherTypesWatchSchema.default('null')
          .meta({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _id: TypesIdSchema.meta({
          description:
            'The watch record identifier as it would be stored in the `.watcher-history` index.',
        }),
        watch_record: WatcherExecuteWatchWatchRecordSchema.meta({
          description:
            'The watch record document as it would be stored in the `.watcher-history` index.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchExecute: t.procedure
    .input(
      z.object({
        debug: z.boolean().default(false).exactOptional(),
        action_modes: z
          .record(z.string(), WatcherTypesActionExecutionModeSchema)
          .meta({
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          })
          .exactOptional(),
        alternative_input: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          })
          .exactOptional(),
        ignore_condition: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        record_execution: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        simulated_actions: WatcherTypesSimulatedActionsSchema.exactOptional(),
        trigger_data: WatcherTypesScheduleTriggerEventSchema.meta({
          description:
            'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        }).exactOptional(),
        watch: WatcherTypesWatchSchema.default('null')
          .meta({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _id: TypesIdSchema.meta({
          description:
            'The watch record identifier as it would be stored in the `.watcher-history` index.',
        }),
        watch_record: WatcherExecuteWatchWatchRecordSchema.meta({
          description:
            'The watch record document as it would be stored in the `.watcher-history` index.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherSettings: t.procedure
    .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(z.object({ index: IndicesTypesIndexSettingsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherSettings: t.procedure
    .input(
      z.object({
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        'index.auto_expand_replicas': z.string().exactOptional(),
        'index.number_of_replicas': z.number().exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherQueryWatches: t.procedure
    .input(
      z.object({
        from: z
          .number()
          .default(0)
          .meta({
            description: 'The offset from the first result to fetch.\nIt must be non-negative.',
          })
          .exactOptional(),
        size: z
          .number()
          .default(10)
          .meta({ description: 'The number of hits to return.\nIt must be non-negative.' })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'A query that filters the watches to be returned.',
        }).exactOptional(),
        sort: TypesSortSchema.meta({
          description: 'One or more fields used to sort the search results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
          },
        }).exactOptional(),
        search_after: TypesSortResultsSchema.meta({
          description:
            'Retrieve the next page of hits using a set of sort values from the previous page.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
          },
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number().meta({ description: 'The total number of watches found.' }),
        watches: z
          .array(WatcherTypesQueryWatchSchema)
          .meta({
            description:
              'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherQueryWatches: t.procedure
    .input(
      z.object({
        from: z
          .number()
          .default(0)
          .meta({
            description: 'The offset from the first result to fetch.\nIt must be non-negative.',
          })
          .exactOptional(),
        size: z
          .number()
          .default(10)
          .meta({ description: 'The number of hits to return.\nIt must be non-negative.' })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'A query that filters the watches to be returned.',
        }).exactOptional(),
        sort: TypesSortSchema.meta({
          description: 'One or more fields used to sort the search results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
          },
        }).exactOptional(),
        search_after: TypesSortResultsSchema.meta({
          description:
            'Retrieve the next page of hits using a set of sort values from the previous page.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
          },
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number().meta({ description: 'The total number of watches found.' }),
        watches: z
          .array(WatcherTypesQueryWatchSchema)
          .meta({
            description:
              'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherStart: t.procedure
    .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherStats: t.procedure
    .input(
      z.object({
        emit_stacktraces: z.boolean().default(false).exactOptional(),
        metric: z
          .xor([WatcherStatsWatcherMetricSchema, z.array(WatcherStatsWatcherMetricSchema)])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        manually_stopped: z.boolean(),
        stats: z.array(WatcherStatsWatcherNodeStatsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherStatsMetric: t.procedure
    .input(
      z.object({
        metric: z.xor([WatcherStatsWatcherMetricSchema, z.array(WatcherStatsWatcherMetricSchema)]),
        emit_stacktraces: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        manually_stopped: z.boolean(),
        stats: z.array(WatcherStatsWatcherNodeStatsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherStop: t.procedure
    .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
