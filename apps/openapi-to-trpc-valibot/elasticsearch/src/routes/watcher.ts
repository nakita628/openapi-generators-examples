import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ watch_id: TypesNameSchema }))
    .output(v.object({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdAck: t.procedure
    .input(v.object({ watch_id: TypesNameSchema }))
    .output(v.object({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdAckActionId: t.procedure
    .input(v.object({ watch_id: TypesNameSchema, action_id: TypesNamesSchema }))
    .output(v.object({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdAckActionId: t.procedure
    .input(v.object({ watch_id: TypesNameSchema, action_id: TypesNamesSchema }))
    .output(v.object({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdActivate: t.procedure
    .input(v.object({ watch_id: TypesNameSchema }))
    .output(v.object({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdActivate: t.procedure
    .input(v.object({ watch_id: TypesNameSchema }))
    .output(v.object({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdDeactivate: t.procedure
    .input(v.object({ watch_id: TypesNameSchema }))
    .output(v.object({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdDeactivate: t.procedure
    .input(v.object({ watch_id: TypesNameSchema }))
    .output(v.object({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherWatchId: t.procedure
    .input(v.object({ id: TypesNameSchema }))
    .output(
      v.object({
        found: v.boolean(),
        _id: TypesIdSchema,
        status: v.optional(WatcherTypesWatchStatusSchema),
        watch: v.optional(WatcherTypesWatchSchema),
        _primary_term: v.optional(v.number()),
        _seq_no: v.optional(TypesSequenceNumberSchema),
        _version: v.optional(TypesVersionNumberSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        active: v.optional(v.boolean(), true),
        if_primary_term: v.optional(v.number()),
        if_seq_no: v.optional(TypesSequenceNumberSchema),
        version: v.optional(TypesVersionNumberSchema),
        actions: v.optional(
          v.pipe(
            v.record(v.string(), WatcherTypesActionSchema),
            v.description('The list of actions that will be run if the condition matches.'),
          ),
        ),
        condition: v.optional(
          v.pipe(
            WatcherTypesConditionContainerSchema,
            v.description('The condition that defines if the actions should be run.'),
          ),
        ),
        input: v.optional(
          v.pipe(
            WatcherTypesInputContainerSchema,
            v.description('The input that defines the input that loads the data for the watch.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description('Metadata JSON that will be copied into the history entries.'),
          ),
        ),
        throttle_period: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
            ),
          ),
        ),
        throttle_period_in_millis: v.optional(
          v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
            ),
          ),
        ),
        transform: v.optional(
          v.pipe(
            TypesTransformContainerSchema,
            v.description(
              'The transform that processes the watch payload to prepare it for the watch actions.',
            ),
          ),
        ),
        trigger: v.optional(
          v.pipe(
            WatcherTypesTriggerContainerSchema,
            v.description('The trigger that defines when the watch should run.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        created: v.boolean(),
        _id: TypesIdSchema,
        _primary_term: v.number(),
        _seq_no: TypesSequenceNumberSchema,
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        active: v.optional(v.boolean(), true),
        if_primary_term: v.optional(v.number()),
        if_seq_no: v.optional(TypesSequenceNumberSchema),
        version: v.optional(TypesVersionNumberSchema),
        actions: v.optional(
          v.pipe(
            v.record(v.string(), WatcherTypesActionSchema),
            v.description('The list of actions that will be run if the condition matches.'),
          ),
        ),
        condition: v.optional(
          v.pipe(
            WatcherTypesConditionContainerSchema,
            v.description('The condition that defines if the actions should be run.'),
          ),
        ),
        input: v.optional(
          v.pipe(
            WatcherTypesInputContainerSchema,
            v.description('The input that defines the input that loads the data for the watch.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description('Metadata JSON that will be copied into the history entries.'),
          ),
        ),
        throttle_period: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
            ),
          ),
        ),
        throttle_period_in_millis: v.optional(
          v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
            ),
          ),
        ),
        transform: v.optional(
          v.pipe(
            TypesTransformContainerSchema,
            v.description(
              'The transform that processes the watch payload to prepare it for the watch actions.',
            ),
          ),
        ),
        trigger: v.optional(
          v.pipe(
            WatcherTypesTriggerContainerSchema,
            v.description('The trigger that defines when the watch should run.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        created: v.boolean(),
        _id: TypesIdSchema,
        _primary_term: v.number(),
        _seq_no: TypesSequenceNumberSchema,
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWatcherWatchId: t.procedure
    .input(v.object({ id: TypesNameSchema }))
    .output(
      v.object({ found: v.boolean(), _id: TypesIdSchema, _version: TypesVersionNumberSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchIdExecute: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        debug: v.optional(v.boolean(), false),
        action_modes: v.optional(
          v.pipe(
            v.record(v.string(), WatcherTypesActionExecutionModeSchema),
            v.description(
              'Determines how to handle the watch actions as part of the watch execution.',
            ),
          ),
        ),
        alternative_input: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'When present, the watch uses this object as a payload instead of executing its own input.',
            ),
          ),
        ),
        ignore_condition: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          ),
        ),
        record_execution: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          ),
        ),
        simulated_actions: v.optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: v.optional(
          v.pipe(
            WatcherTypesScheduleTriggerEventSchema,
            v.description(
              'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            ),
          ),
        ),
        watch: v.pipe(
          v.optional(WatcherTypesWatchSchema, 'null'),
          v.description(
            'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        _id: v.pipe(
          TypesIdSchema,
          v.description(
            'The watch record identifier as it would be stored in the `.watcher-history` index.',
          ),
        ),
        watch_record: v.pipe(
          WatcherExecuteWatchWatchRecordSchema,
          v.description(
            'The watch record document as it would be stored in the `.watcher-history` index.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchIdExecute: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        debug: v.optional(v.boolean(), false),
        action_modes: v.optional(
          v.pipe(
            v.record(v.string(), WatcherTypesActionExecutionModeSchema),
            v.description(
              'Determines how to handle the watch actions as part of the watch execution.',
            ),
          ),
        ),
        alternative_input: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'When present, the watch uses this object as a payload instead of executing its own input.',
            ),
          ),
        ),
        ignore_condition: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          ),
        ),
        record_execution: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          ),
        ),
        simulated_actions: v.optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: v.optional(
          v.pipe(
            WatcherTypesScheduleTriggerEventSchema,
            v.description(
              'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            ),
          ),
        ),
        watch: v.pipe(
          v.optional(WatcherTypesWatchSchema, 'null'),
          v.description(
            'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        _id: v.pipe(
          TypesIdSchema,
          v.description(
            'The watch record identifier as it would be stored in the `.watcher-history` index.',
          ),
        ),
        watch_record: v.pipe(
          WatcherExecuteWatchWatchRecordSchema,
          v.description(
            'The watch record document as it would be stored in the `.watcher-history` index.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchExecute: t.procedure
    .input(
      v.object({
        debug: v.optional(v.boolean(), false),
        action_modes: v.optional(
          v.pipe(
            v.record(v.string(), WatcherTypesActionExecutionModeSchema),
            v.description(
              'Determines how to handle the watch actions as part of the watch execution.',
            ),
          ),
        ),
        alternative_input: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'When present, the watch uses this object as a payload instead of executing its own input.',
            ),
          ),
        ),
        ignore_condition: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          ),
        ),
        record_execution: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          ),
        ),
        simulated_actions: v.optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: v.optional(
          v.pipe(
            WatcherTypesScheduleTriggerEventSchema,
            v.description(
              'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            ),
          ),
        ),
        watch: v.pipe(
          v.optional(WatcherTypesWatchSchema, 'null'),
          v.description(
            'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        _id: v.pipe(
          TypesIdSchema,
          v.description(
            'The watch record identifier as it would be stored in the `.watcher-history` index.',
          ),
        ),
        watch_record: v.pipe(
          WatcherExecuteWatchWatchRecordSchema,
          v.description(
            'The watch record document as it would be stored in the `.watcher-history` index.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchExecute: t.procedure
    .input(
      v.object({
        debug: v.optional(v.boolean(), false),
        action_modes: v.optional(
          v.pipe(
            v.record(v.string(), WatcherTypesActionExecutionModeSchema),
            v.description(
              'Determines how to handle the watch actions as part of the watch execution.',
            ),
          ),
        ),
        alternative_input: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'When present, the watch uses this object as a payload instead of executing its own input.',
            ),
          ),
        ),
        ignore_condition: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          ),
        ),
        record_execution: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          ),
        ),
        simulated_actions: v.optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: v.optional(
          v.pipe(
            WatcherTypesScheduleTriggerEventSchema,
            v.description(
              'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            ),
          ),
        ),
        watch: v.pipe(
          v.optional(WatcherTypesWatchSchema, 'null'),
          v.description(
            'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        _id: v.pipe(
          TypesIdSchema,
          v.description(
            'The watch record identifier as it would be stored in the `.watcher-history` index.',
          ),
        ),
        watch_record: v.pipe(
          WatcherExecuteWatchWatchRecordSchema,
          v.description(
            'The watch record document as it would be stored in the `.watcher-history` index.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherSettings: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(v.object({ index: IndicesTypesIndexSettingsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherSettings: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema),
        'index.auto_expand_replicas': v.optional(v.string()),
        'index.number_of_replicas': v.optional(v.number()),
      }),
    )
    .output(v.object({ acknowledged: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherQueryWatches: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.optional(v.number(), 0),
          v.description('The offset from the first result to fetch.\nIt must be non-negative.'),
        ),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description('The number of hits to return.\nIt must be non-negative.'),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('A query that filters the watches to be returned.'),
          ),
        ),
        sort: v.optional(
          v.pipe(
            TypesSortSchema,
            v.description('One or more fields used to sort the search results.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            TypesSortResultsSchema,
            v.description(
              'Retrieve the next page of hits using a set of sort values from the previous page.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.description('The total number of watches found.')),
        watches: v.pipe(
          v.array(WatcherTypesQueryWatchSchema),
          v.description(
            'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherQueryWatches: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.optional(v.number(), 0),
          v.description('The offset from the first result to fetch.\nIt must be non-negative.'),
        ),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description('The number of hits to return.\nIt must be non-negative.'),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('A query that filters the watches to be returned.'),
          ),
        ),
        sort: v.optional(
          v.pipe(
            TypesSortSchema,
            v.description('One or more fields used to sort the search results.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            TypesSortResultsSchema,
            v.description(
              'Retrieve the next page of hits using a set of sort values from the previous page.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.description('The total number of watches found.')),
        watches: v.pipe(
          v.array(WatcherTypesQueryWatchSchema),
          v.description(
            'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherStart: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherStats: t.procedure
    .input(
      v.object({
        emit_stacktraces: v.optional(v.boolean(), false),
        metric: v.optional(
          v.union([WatcherStatsWatcherMetricSchema, v.array(WatcherStatsWatcherMetricSchema)]),
        ),
      }),
    )
    .output(
      v.object({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        manually_stopped: v.boolean(),
        stats: v.array(WatcherStatsWatcherNodeStatsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherStatsMetric: t.procedure
    .input(
      v.object({
        metric: v.union([
          WatcherStatsWatcherMetricSchema,
          v.array(WatcherStatsWatcherMetricSchema),
        ]),
        emit_stacktraces: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        manually_stopped: v.boolean(),
        stats: v.array(WatcherStatsWatcherNodeStatsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherStop: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
