import { os } from '@orpc/server'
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

export const postWatcherWatchWatchIdAck = os
  .route({
    method: 'POST',
    path: '/_watcher/watch/{watch_id}/_ack',
    tags: ['watcher'],
    summary: 'Acknowledge a watch',
    description:
      "Acknowledging a watch enables you to manually throttle the execution of the watch's actions.\n\nThe acknowledgement state of an action is stored in the `status.actions.<id>.ack.state` structure.\n\nIMPORTANT: If the specified watch is currently being executed, this API will return an error\nThe reason for this behavior is to prevent overwriting the watch status from a watch execution.\n\nAcknowledging an action throttles further executions of that action until its `ack.state` is reset to `awaits_successful_execution`.\nThis happens when the condition of the watch is not met (the condition evaluates to false).\nTo demonstrate how throttling works in practice and how it can be configured for individual actions within a watch, refer to External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n",
  })
  .input(z.object({ watch_id: TypesNameSchema }))
  .output(z.object({ status: WatcherTypesWatchStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWatcherWatchWatchIdAck = os
  .route({
    method: 'PUT',
    path: '/_watcher/watch/{watch_id}/_ack',
    tags: ['watcher'],
    summary: 'Acknowledge a watch',
    description:
      "Acknowledging a watch enables you to manually throttle the execution of the watch's actions.\n\nThe acknowledgement state of an action is stored in the `status.actions.<id>.ack.state` structure.\n\nIMPORTANT: If the specified watch is currently being executed, this API will return an error\nThe reason for this behavior is to prevent overwriting the watch status from a watch execution.\n\nAcknowledging an action throttles further executions of that action until its `ack.state` is reset to `awaits_successful_execution`.\nThis happens when the condition of the watch is not met (the condition evaluates to false).\nTo demonstrate how throttling works in practice and how it can be configured for individual actions within a watch, refer to External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n",
  })
  .input(z.object({ watch_id: TypesNameSchema }))
  .output(z.object({ status: WatcherTypesWatchStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatcherWatchWatchIdAckActionId = os
  .route({
    method: 'POST',
    path: '/_watcher/watch/{watch_id}/_ack/{action_id}',
    tags: ['watcher'],
    summary: 'Acknowledge a watch',
    description:
      "Acknowledging a watch enables you to manually throttle the execution of the watch's actions.\n\nThe acknowledgement state of an action is stored in the `status.actions.<id>.ack.state` structure.\n\nIMPORTANT: If the specified watch is currently being executed, this API will return an error\nThe reason for this behavior is to prevent overwriting the watch status from a watch execution.\n\nAcknowledging an action throttles further executions of that action until its `ack.state` is reset to `awaits_successful_execution`.\nThis happens when the condition of the watch is not met (the condition evaluates to false).\nTo demonstrate how throttling works in practice and how it can be configured for individual actions within a watch, refer to External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n",
  })
  .input(z.object({ watch_id: TypesNameSchema, action_id: TypesNamesSchema }))
  .output(z.object({ status: WatcherTypesWatchStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWatcherWatchWatchIdAckActionId = os
  .route({
    method: 'PUT',
    path: '/_watcher/watch/{watch_id}/_ack/{action_id}',
    tags: ['watcher'],
    summary: 'Acknowledge a watch',
    description:
      "Acknowledging a watch enables you to manually throttle the execution of the watch's actions.\n\nThe acknowledgement state of an action is stored in the `status.actions.<id>.ack.state` structure.\n\nIMPORTANT: If the specified watch is currently being executed, this API will return an error\nThe reason for this behavior is to prevent overwriting the watch status from a watch execution.\n\nAcknowledging an action throttles further executions of that action until its `ack.state` is reset to `awaits_successful_execution`.\nThis happens when the condition of the watch is not met (the condition evaluates to false).\nTo demonstrate how throttling works in practice and how it can be configured for individual actions within a watch, refer to External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n",
  })
  .input(z.object({ watch_id: TypesNameSchema, action_id: TypesNamesSchema }))
  .output(z.object({ status: WatcherTypesWatchStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatcherWatchWatchIdActivate = os
  .route({
    method: 'POST',
    path: '/_watcher/watch/{watch_id}/_activate',
    tags: ['watcher'],
    summary: 'Activate a watch',
    description:
      'A watch can be either active or inactive.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(z.object({ watch_id: TypesNameSchema }))
  .output(z.object({ status: WatcherTypesActivationStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWatcherWatchWatchIdActivate = os
  .route({
    method: 'PUT',
    path: '/_watcher/watch/{watch_id}/_activate',
    tags: ['watcher'],
    summary: 'Activate a watch',
    description:
      'A watch can be either active or inactive.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(z.object({ watch_id: TypesNameSchema }))
  .output(z.object({ status: WatcherTypesActivationStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatcherWatchWatchIdDeactivate = os
  .route({
    method: 'POST',
    path: '/_watcher/watch/{watch_id}/_deactivate',
    tags: ['watcher'],
    summary: 'Deactivate a watch',
    description:
      'A watch can be either active or inactive.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(z.object({ watch_id: TypesNameSchema }))
  .output(z.object({ status: WatcherTypesActivationStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWatcherWatchWatchIdDeactivate = os
  .route({
    method: 'PUT',
    path: '/_watcher/watch/{watch_id}/_deactivate',
    tags: ['watcher'],
    summary: 'Deactivate a watch',
    description:
      'A watch can be either active or inactive.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(z.object({ watch_id: TypesNameSchema }))
  .output(z.object({ status: WatcherTypesActivationStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWatcherWatchId = os
  .route({
    method: 'GET',
    path: '/_watcher/watch/{id}',
    tags: ['watcher'],
    summary: 'Get a watch',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_watcher`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatcherWatchId = os
  .route({
    method: 'POST',
    path: '/_watcher/watch/{id}',
    tags: ['watcher'],
    summary: 'Create or update a watch',
    description:
      'When a watch is registered, a new document that represents the watch is added to the `.watches` index and its trigger is immediately registered with the relevant trigger engine.\nTypically for the `schedule` trigger, the scheduler is the trigger engine.\n\nIMPORTANT: You must use Kibana or this API to create a watch.\nDo not add a watch directly to the `.watches` index by using the Elasticsearch index API.\nIf Elasticsearch security features are enabled, do not give users write privileges on the `.watches` index.\n\nWhen you add a watch you can also define its initial active state by setting the *active* parameter.\n\nWhen Elasticsearch security features are enabled, your watch can index or search only on indices for which the user that stored the watch has privileges.\nIf the user is able to read index `a`, but not index `b`, the same will apply when the watch runs.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      active: z.stringbool().default(true).exactOptional(),
      if_primary_term: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWatcherWatchId = os
  .route({
    method: 'PUT',
    path: '/_watcher/watch/{id}',
    tags: ['watcher'],
    summary: 'Create or update a watch',
    description:
      'When a watch is registered, a new document that represents the watch is added to the `.watches` index and its trigger is immediately registered with the relevant trigger engine.\nTypically for the `schedule` trigger, the scheduler is the trigger engine.\n\nIMPORTANT: You must use Kibana or this API to create a watch.\nDo not add a watch directly to the `.watches` index by using the Elasticsearch index API.\nIf Elasticsearch security features are enabled, do not give users write privileges on the `.watches` index.\n\nWhen you add a watch you can also define its initial active state by setting the *active* parameter.\n\nWhen Elasticsearch security features are enabled, your watch can index or search only on indices for which the user that stored the watch has privileges.\nIf the user is able to read index `a`, but not index `b`, the same will apply when the watch runs.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      active: z.stringbool().default(true).exactOptional(),
      if_primary_term: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWatcherWatchId = os
  .route({
    method: 'DELETE',
    path: '/_watcher/watch/{id}',
    tags: ['watcher'],
    summary: 'Delete a watch',
    description:
      'When the watch is removed, the document representing the watch in the `.watches` index is gone and it will never be run again.\n\nDeleting a watch does not delete any watch execution records related to this watch from the watch history.\n\nIMPORTANT: Deleting a watch must be done by using only this API.\nDo not delete the watch directly from the `.watches` index using the Elasticsearch delete document API\nWhen Elasticsearch security features are enabled, make sure no write privileges are granted to anyone for the `.watches` index.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(z.object({ id: TypesNameSchema }))
  .output(z.object({ found: z.boolean(), _id: TypesIdSchema, _version: TypesVersionNumberSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatcherWatchIdExecute = os
  .route({
    method: 'POST',
    path: '/_watcher/watch/{id}/_execute',
    tags: ['watcher'],
    summary: 'Run a watch',
    description:
      'This API can be used to force execution of the watch outside of its triggering logic or to simulate the watch execution for debugging purposes.\n\nFor testing and debugging purposes, you also have fine-grained control on how the watch runs.\nYou can run the watch without running all of its actions or alternatively by simulating them.\nYou can also force execution by ignoring the watch condition and control whether a watch record would be written to the watch history after it runs.\n\nYou can use the run watch API to run watches that are not yet registered by specifying the watch definition inline.\nThis serves as great tool for testing and debugging your watches prior to adding them to Watcher.\n\nWhen Elasticsearch security features are enabled on your cluster, watches are run with the privileges of the user that stored the watches.\nIf your user is allowed to read index `a`, but not index `b`, then the exact same set of rules will apply during execution of a watch.\n\nWhen using the run watch API, the authorization data of the user that called the API will be used as a base, instead of the information who stored the watch.\nRefer to the external documentation for examples of watch execution requests, including existing, customized, and inline watches.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      debug: z.stringbool().default(false).exactOptional(),
      action_modes: z
        .record(z.string(), WatcherTypesActionExecutionModeSchema)
        .meta({
          description: 'Determines how to handle the watch actions as part of the watch execution.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWatcherWatchIdExecute = os
  .route({
    method: 'PUT',
    path: '/_watcher/watch/{id}/_execute',
    tags: ['watcher'],
    summary: 'Run a watch',
    description:
      'This API can be used to force execution of the watch outside of its triggering logic or to simulate the watch execution for debugging purposes.\n\nFor testing and debugging purposes, you also have fine-grained control on how the watch runs.\nYou can run the watch without running all of its actions or alternatively by simulating them.\nYou can also force execution by ignoring the watch condition and control whether a watch record would be written to the watch history after it runs.\n\nYou can use the run watch API to run watches that are not yet registered by specifying the watch definition inline.\nThis serves as great tool for testing and debugging your watches prior to adding them to Watcher.\n\nWhen Elasticsearch security features are enabled on your cluster, watches are run with the privileges of the user that stored the watches.\nIf your user is allowed to read index `a`, but not index `b`, then the exact same set of rules will apply during execution of a watch.\n\nWhen using the run watch API, the authorization data of the user that called the API will be used as a base, instead of the information who stored the watch.\nRefer to the external documentation for examples of watch execution requests, including existing, customized, and inline watches.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      debug: z.stringbool().default(false).exactOptional(),
      action_modes: z
        .record(z.string(), WatcherTypesActionExecutionModeSchema)
        .meta({
          description: 'Determines how to handle the watch actions as part of the watch execution.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatcherWatchExecute = os
  .route({
    method: 'POST',
    path: '/_watcher/watch/_execute',
    tags: ['watcher'],
    summary: 'Run a watch',
    description:
      'This API can be used to force execution of the watch outside of its triggering logic or to simulate the watch execution for debugging purposes.\n\nFor testing and debugging purposes, you also have fine-grained control on how the watch runs.\nYou can run the watch without running all of its actions or alternatively by simulating them.\nYou can also force execution by ignoring the watch condition and control whether a watch record would be written to the watch history after it runs.\n\nYou can use the run watch API to run watches that are not yet registered by specifying the watch definition inline.\nThis serves as great tool for testing and debugging your watches prior to adding them to Watcher.\n\nWhen Elasticsearch security features are enabled on your cluster, watches are run with the privileges of the user that stored the watches.\nIf your user is allowed to read index `a`, but not index `b`, then the exact same set of rules will apply during execution of a watch.\n\nWhen using the run watch API, the authorization data of the user that called the API will be used as a base, instead of the information who stored the watch.\nRefer to the external documentation for examples of watch execution requests, including existing, customized, and inline watches.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(
    z.object({
      debug: z.stringbool().default(false).exactOptional(),
      action_modes: z
        .record(z.string(), WatcherTypesActionExecutionModeSchema)
        .meta({
          description: 'Determines how to handle the watch actions as part of the watch execution.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWatcherWatchExecute = os
  .route({
    method: 'PUT',
    path: '/_watcher/watch/_execute',
    tags: ['watcher'],
    summary: 'Run a watch',
    description:
      'This API can be used to force execution of the watch outside of its triggering logic or to simulate the watch execution for debugging purposes.\n\nFor testing and debugging purposes, you also have fine-grained control on how the watch runs.\nYou can run the watch without running all of its actions or alternatively by simulating them.\nYou can also force execution by ignoring the watch condition and control whether a watch record would be written to the watch history after it runs.\n\nYou can use the run watch API to run watches that are not yet registered by specifying the watch definition inline.\nThis serves as great tool for testing and debugging your watches prior to adding them to Watcher.\n\nWhen Elasticsearch security features are enabled on your cluster, watches are run with the privileges of the user that stored the watches.\nIf your user is allowed to read index `a`, but not index `b`, then the exact same set of rules will apply during execution of a watch.\n\nWhen using the run watch API, the authorization data of the user that called the API will be used as a base, instead of the information who stored the watch.\nRefer to the external documentation for examples of watch execution requests, including existing, customized, and inline watches.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(
    z.object({
      debug: z.stringbool().default(false).exactOptional(),
      action_modes: z
        .record(z.string(), WatcherTypesActionExecutionModeSchema)
        .meta({
          description: 'Determines how to handle the watch actions as part of the watch execution.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWatcherSettings = os
  .route({
    method: 'GET',
    path: '/_watcher/settings',
    tags: ['watcher'],
    summary: 'Get Watcher index settings',
    description:
      'Get settings for the Watcher internal index (`.watches`).\nOnly a subset of settings are shown, for example `index.auto_expand_replicas` and `index.number_of_replicas`.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
  .output(z.object({ index: IndicesTypesIndexSettingsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWatcherSettings = os
  .route({
    method: 'PUT',
    path: '/_watcher/settings',
    tags: ['watcher'],
    summary: 'Update Watcher index settings',
    description:
      'Update settings for the Watcher internal index (`.watches`).\nOnly a subset of settings can be modified.\nThis includes `index.auto_expand_replicas`, `index.number_of_replicas`, `index.routing.allocation.exclude.*`,\n`index.routing.allocation.include.*` and `index.routing.allocation.require.*`.\nModification of `index.routing.allocation.include._tier_preference` is an exception and is not allowed as the\nWatcher shards must always be in the `data_content` tier.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(
    z.object({
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.exactOptional(),
      'index.auto_expand_replicas': z.string().exactOptional(),
      'index.number_of_replicas': z.number().exactOptional(),
    }),
  )
  .output(z.object({ acknowledged: z.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWatcherQueryWatches = os
  .route({
    method: 'GET',
    path: '/_watcher/_query/watches',
    tags: ['watcher'],
    summary: 'Query watches',
    description:
      'Get all registered watches in a paginated manner and optionally filter watches by a query.\n\nNote that only the `_id` and `metadata.*` fields are queryable or sortable.\n\n## Required authorization\n\n* Cluster privileges: `monitor_watcher`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatcherQueryWatches = os
  .route({
    method: 'POST',
    path: '/_watcher/_query/watches',
    tags: ['watcher'],
    summary: 'Query watches',
    description:
      'Get all registered watches in a paginated manner and optionally filter watches by a query.\n\nNote that only the `_id` and `metadata.*` fields are queryable or sortable.\n\n## Required authorization\n\n* Cluster privileges: `monitor_watcher`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatcherStart = os
  .route({
    method: 'POST',
    path: '/_watcher/_start',
    tags: ['watcher'],
    summary: 'Start the watch service',
    description:
      'Start the Watcher service if it is not already running.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWatcherStats = os
  .route({
    method: 'GET',
    path: '/_watcher/stats',
    tags: ['watcher'],
    summary: 'Get Watcher statistics',
    description:
      'This API always returns basic metrics.\nYou retrieve more metrics by using the metric parameter.\n\n## Required authorization\n\n* Cluster privileges: `monitor_watcher`\n',
  })
  .input(
    z.object({
      emit_stacktraces: z.stringbool().default(false).exactOptional(),
      metric: z
        .union([
          WatcherStatsWatcherMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(WatcherStatsWatcherMetricSchema),
          ),
        ])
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWatcherStatsMetric = os
  .route({
    method: 'GET',
    path: '/_watcher/stats/{metric}',
    tags: ['watcher'],
    summary: 'Get Watcher statistics',
    description:
      'This API always returns basic metrics.\nYou retrieve more metrics by using the metric parameter.\n\n## Required authorization\n\n* Cluster privileges: `monitor_watcher`\n',
  })
  .input(
    z.object({
      metric: z.union([
        WatcherStatsWatcherMetricSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(WatcherStatsWatcherMetricSchema),
        ),
      ]),
      emit_stacktraces: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatcherStop = os
  .route({
    method: 'POST',
    path: '/_watcher/_stop',
    tags: ['watcher'],
    summary: 'Stop the watch service',
    description:
      'Stop the Watcher service if it is running.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
  })
  .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
