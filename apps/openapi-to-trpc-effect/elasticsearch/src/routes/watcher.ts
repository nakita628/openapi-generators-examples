import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ watch_id: TypesNameSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ status: WatcherTypesWatchStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdAck: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ watch_id: TypesNameSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ status: WatcherTypesWatchStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdAckActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ watch_id: TypesNameSchema, action_id: TypesNamesSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ status: WatcherTypesWatchStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdAckActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ watch_id: TypesNameSchema, action_id: TypesNamesSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ status: WatcherTypesWatchStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ watch_id: TypesNameSchema })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: WatcherTypesActivationStatusSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ watch_id: TypesNameSchema })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: WatcherTypesActivationStatusSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ watch_id: TypesNameSchema })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: WatcherTypesActivationStatusSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ watch_id: TypesNameSchema })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: WatcherTypesActivationStatusSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherWatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesNameSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          found: Schema.Boolean,
          _id: TypesIdSchema,
          status: Schema.optionalKey(WatcherTypesWatchStatusSchema),
          watch: Schema.optionalKey(WatcherTypesWatchSchema),
          _primary_term: Schema.optionalKey(Schema.Number),
          _seq_no: Schema.optionalKey(TypesSequenceNumberSchema),
          _version: Schema.optionalKey(TypesVersionNumberSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          if_primary_term: Schema.optionalKey(Schema.Number),
          if_seq_no: Schema.optionalKey(TypesSequenceNumberSchema),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          actions: Schema.optionalKey(
            Schema.Record(Schema.String, WatcherTypesActionSchema).annotate({
              description: 'The list of actions that will be run if the condition matches.',
            }),
          ),
          condition: Schema.optionalKey(
            WatcherTypesConditionContainerSchema.annotate({
              description: 'The condition that defines if the actions should be run.',
            }),
          ),
          input: Schema.optionalKey(
            WatcherTypesInputContainerSchema.annotate({
              description: 'The input that defines the input that loads the data for the watch.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description: 'Metadata JSON that will be copied into the history entries.',
            }),
          ),
          throttle_period: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
            }),
          ),
          throttle_period_in_millis: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description:
                'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
            }),
          ),
          transform: Schema.optionalKey(
            TypesTransformContainerSchema.annotate({
              description:
                'The transform that processes the watch payload to prepare it for the watch actions.',
            }),
          ),
          trigger: Schema.optionalKey(
            WatcherTypesTriggerContainerSchema.annotate({
              description: 'The trigger that defines when the watch should run.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created: Schema.Boolean,
          _id: TypesIdSchema,
          _primary_term: Schema.Number,
          _seq_no: TypesSequenceNumberSchema,
          _version: TypesVersionNumberSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          if_primary_term: Schema.optionalKey(Schema.Number),
          if_seq_no: Schema.optionalKey(TypesSequenceNumberSchema),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          actions: Schema.optionalKey(
            Schema.Record(Schema.String, WatcherTypesActionSchema).annotate({
              description: 'The list of actions that will be run if the condition matches.',
            }),
          ),
          condition: Schema.optionalKey(
            WatcherTypesConditionContainerSchema.annotate({
              description: 'The condition that defines if the actions should be run.',
            }),
          ),
          input: Schema.optionalKey(
            WatcherTypesInputContainerSchema.annotate({
              description: 'The input that defines the input that loads the data for the watch.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description: 'Metadata JSON that will be copied into the history entries.',
            }),
          ),
          throttle_period: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
            }),
          ),
          throttle_period_in_millis: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description:
                'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
            }),
          ),
          transform: Schema.optionalKey(
            TypesTransformContainerSchema.annotate({
              description:
                'The transform that processes the watch payload to prepare it for the watch actions.',
            }),
          ),
          trigger: Schema.optionalKey(
            WatcherTypesTriggerContainerSchema.annotate({
              description: 'The trigger that defines when the watch should run.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created: Schema.Boolean,
          _id: TypesIdSchema,
          _primary_term: Schema.Number,
          _seq_no: TypesSequenceNumberSchema,
          _version: TypesVersionNumberSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWatcherWatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesNameSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          found: Schema.Boolean,
          _id: TypesIdSchema,
          _version: TypesVersionNumberSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          debug: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action_modes: Schema.optionalKey(
            Schema.Record(Schema.String, WatcherTypesActionExecutionModeSchema).annotate({
              description:
                'Determines how to handle the watch actions as part of the watch execution.',
            }),
          ),
          alternative_input: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'When present, the watch uses this object as a payload instead of executing its own input.',
            }),
          ),
          ignore_condition: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          }),
          record_execution: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          }),
          simulated_actions: Schema.optionalKey(WatcherTypesSimulatedActionsSchema),
          trigger_data: Schema.optionalKey(
            WatcherTypesScheduleTriggerEventSchema.annotate({
              description:
                'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            }),
          ),
          watch: WatcherTypesWatchSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('null')),
          ).annotate({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: TypesIdSchema.annotate({
            description:
              'The watch record identifier as it would be stored in the `.watcher-history` index.',
          }),
          watch_record: WatcherExecuteWatchWatchRecordSchema.annotate({
            description:
              'The watch record document as it would be stored in the `.watcher-history` index.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          debug: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action_modes: Schema.optionalKey(
            Schema.Record(Schema.String, WatcherTypesActionExecutionModeSchema).annotate({
              description:
                'Determines how to handle the watch actions as part of the watch execution.',
            }),
          ),
          alternative_input: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'When present, the watch uses this object as a payload instead of executing its own input.',
            }),
          ),
          ignore_condition: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          }),
          record_execution: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          }),
          simulated_actions: Schema.optionalKey(WatcherTypesSimulatedActionsSchema),
          trigger_data: Schema.optionalKey(
            WatcherTypesScheduleTriggerEventSchema.annotate({
              description:
                'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            }),
          ),
          watch: WatcherTypesWatchSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('null')),
          ).annotate({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: TypesIdSchema.annotate({
            description:
              'The watch record identifier as it would be stored in the `.watcher-history` index.',
          }),
          watch_record: WatcherExecuteWatchWatchRecordSchema.annotate({
            description:
              'The watch record document as it would be stored in the `.watcher-history` index.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debug: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action_modes: Schema.optionalKey(
            Schema.Record(Schema.String, WatcherTypesActionExecutionModeSchema).annotate({
              description:
                'Determines how to handle the watch actions as part of the watch execution.',
            }),
          ),
          alternative_input: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'When present, the watch uses this object as a payload instead of executing its own input.',
            }),
          ),
          ignore_condition: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          }),
          record_execution: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          }),
          simulated_actions: Schema.optionalKey(WatcherTypesSimulatedActionsSchema),
          trigger_data: Schema.optionalKey(
            WatcherTypesScheduleTriggerEventSchema.annotate({
              description:
                'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            }),
          ),
          watch: WatcherTypesWatchSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('null')),
          ).annotate({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: TypesIdSchema.annotate({
            description:
              'The watch record identifier as it would be stored in the `.watcher-history` index.',
          }),
          watch_record: WatcherExecuteWatchWatchRecordSchema.annotate({
            description:
              'The watch record document as it would be stored in the `.watcher-history` index.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debug: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action_modes: Schema.optionalKey(
            Schema.Record(Schema.String, WatcherTypesActionExecutionModeSchema).annotate({
              description:
                'Determines how to handle the watch actions as part of the watch execution.',
            }),
          ),
          alternative_input: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'When present, the watch uses this object as a payload instead of executing its own input.',
            }),
          ),
          ignore_condition: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          }),
          record_execution: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          }),
          simulated_actions: Schema.optionalKey(WatcherTypesSimulatedActionsSchema),
          trigger_data: Schema.optionalKey(
            WatcherTypesScheduleTriggerEventSchema.annotate({
              description:
                'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            }),
          ),
          watch: WatcherTypesWatchSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('null')),
          ).annotate({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: TypesIdSchema.annotate({
            description:
              'The watch record identifier as it would be stored in the `.watcher-history` index.',
          }),
          watch_record: WatcherExecuteWatchWatchRecordSchema.annotate({
            description:
              'The watch record document as it would be stored in the `.watcher-history` index.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ index: IndicesTypesIndexSettingsSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: Schema.optionalKey(TypesDurationSchema),
          'index.auto_expand_replicas': Schema.optionalKey(Schema.String),
          'index.number_of_replicas': Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ acknowledged: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherQueryWatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            description: 'The offset from the first result to fetch.\nIt must be non-negative.',
          }),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description: 'The number of hits to return.\nIt must be non-negative.',
          }),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'A query that filters the watches to be returned.',
            }),
          ),
          sort: Schema.optionalKey(
            TypesSortSchema.annotate({
              description: 'One or more fields used to sort the search results.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description:
                'Retrieve the next page of hits using a set of sort values from the previous page.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.annotate({ description: 'The total number of watches found.' }),
          watches: Schema.Array(WatcherTypesQueryWatchSchema).annotate({
            description:
              'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherQueryWatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            description: 'The offset from the first result to fetch.\nIt must be non-negative.',
          }),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description: 'The number of hits to return.\nIt must be non-negative.',
          }),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'A query that filters the watches to be returned.',
            }),
          ),
          sort: Schema.optionalKey(
            TypesSortSchema.annotate({
              description: 'One or more fields used to sort the search results.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description:
                'Retrieve the next page of hits using a set of sort values from the previous page.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.annotate({ description: 'The total number of watches found.' }),
          watches: Schema.Array(WatcherTypesQueryWatchSchema).annotate({
            description:
              'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emit_stacktraces: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metric: Schema.optionalKey(
            Schema.Union([
              WatcherStatsWatcherMetricSchema,
              Schema.Array(WatcherStatsWatcherMetricSchema),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _nodes: TypesNodeStatisticsSchema,
          cluster_name: TypesNameSchema,
          manually_stopped: Schema.Boolean,
          stats: Schema.Array(WatcherStatsWatcherNodeStatsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherStatsMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.Union([
            WatcherStatsWatcherMetricSchema,
            Schema.Array(WatcherStatsWatcherMetricSchema),
          ]),
          emit_stacktraces: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _nodes: TypesNodeStatisticsSchema,
          cluster_name: TypesNameSchema,
          manually_stopped: Schema.Boolean,
          stats: Schema.Array(WatcherStatsWatcherNodeStatsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
