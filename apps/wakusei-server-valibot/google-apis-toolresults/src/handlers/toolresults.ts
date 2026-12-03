import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AppStartTimeSchema,
  BasicPerfSampleSeriesSchema,
  BatchCreatePerfSamplesResponseSchema,
  DurationSchema,
  EnvironmentSchema,
  ExecutionSchema,
  FileReferenceSchema,
  GraphicsStatsSchema,
  HistorySchema,
  ListEnvironmentsResponseSchema,
  ListExecutionsResponseSchema,
  ListHistoriesResponseSchema,
  ListPerfSampleSeriesResponseSchema,
  ListPerfSamplesResponseSchema,
  ListScreenshotClustersResponseSchema,
  ListStepAccessibilityClustersResponseSchema,
  ListStepThumbnailsResponseSchema,
  ListStepsResponseSchema,
  ListTestCasesResponseSchema,
  MatrixDimensionDefinitionSchema,
  MultiStepSchema,
  OutcomeSchema,
  PerfEnvironmentSchema,
  PerfMetricsSummarySchema,
  PerfSampleSchema,
  PerfSampleSeriesSchema,
  ProjectSettingsSchema,
  ScreenshotClusterSchema,
  SpecificationSchema,
  StepDimensionValueEntrySchema,
  StepLabelsEntrySchema,
  StepSchema,
  TestCaseSchema,
  TestExecutionStepSchema,
  TimestampSchema,
  ToolExecutionStepSchema,
} from '../components'

export const getToolresultsV1beta3ProjectsProjectIdHistories = os
  .route({
    method: 'GET',
    path: '/toolresults/v1beta3/projects/{projectId}/histories',
    tags: ['projects'],
    description:
      'Lists Histories for a given Project. The histories are sorted by modification time in descending order. The history_id key will be used to order the history with the same modification time. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the History does not exist',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      filterByName: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListHistoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolresultsV1beta3ProjectsProjectIdHistories = os
  .route({
    method: 'POST',
    path: '/toolresults/v1beta3/projects/{projectId}/histories',
    tags: ['projects'],
    description:
      'Creates a History. The returned History will have the id set. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing project does not exist',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      requestId: v.optional(v.string()),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A short human-readable (plain text) name to display in the UI. Maximum of 100 characters. - In response: present if set during create. - In create request: optional',
          ),
        ),
      ),
      historyId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique identifier within a project for this History. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create request: never set',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A name to uniquely identify a history within a project. Maximum of 200 characters. - In response always set - In create request: always set',
          ),
        ),
      ),
      testPlatform: v.optional(
        v.pipe(
          v.picklist(['unknownPlatform', 'android', 'ios']),
          v.description(
            'The platform of the test history. - In response: always set. Returns the platform of the last execution if unknown.',
          ),
        ),
      ),
    }),
  )
  .output(HistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryId = os
  .route({
    method: 'GET',
    path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}',
    tags: ['projects'],
    description:
      'Gets a History. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the History does not exist',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectId: v.string(),
      historyId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(HistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutions = os
  .route({
    method: 'GET',
    path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions',
    tags: ['projects'],
    description:
      'Lists Executions for a given History. The executions are sorted by creation_time in descending order. The execution_id key will be used to order the executions with the same creation_time. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing History does not exist',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectId: v.string(),
      historyId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutions = os
  .route({
    method: 'POST',
    path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions',
    tags: ['projects'],
    description:
      'Creates an Execution. The returned Execution will have the id set. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing History does not exist',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectId: v.string(),
      historyId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      requestId: v.optional(v.string()),
      completionTime: v.optional(TimestampSchema),
      creationTime: v.optional(TimestampSchema),
      dimensionDefinitions: v.optional(
        v.pipe(
          v.array(MatrixDimensionDefinitionSchema),
          v.description(
            'The dimensions along which different steps in this execution may vary. This must remain fixed over the life of the execution. Returns INVALID_ARGUMENT if this field is set in an update request. Returns INVALID_ARGUMENT if the same name occurs in more than one dimension_definition. Returns INVALID_ARGUMENT if the size of the list is over 100. - In response: present if set by create - In create request: optional - In update request: never set',
          ),
        ),
      ),
      executionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique identifier within a History for this Execution. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create/update request: never set',
          ),
        ),
      ),
      outcome: v.optional(OutcomeSchema),
      specification: v.optional(SpecificationSchema),
      state: v.optional(
        v.pipe(
          v.picklist(['unknownState', 'pending', 'inProgress', 'complete']),
          v.description(
            'The initial state is IN_PROGRESS. The only legal state transitions is from IN_PROGRESS to COMPLETE. A PRECONDITION_FAILED will be returned if an invalid transition is requested. The state can only be set to COMPLETE once. A FAILED_PRECONDITION will be returned if the state is set to COMPLETE multiple times. If the state is set to COMPLETE, all the in-progress steps within the execution will be set as COMPLETE. If the outcome of the step is not set, the outcome will be set to INCONCLUSIVE. - In response always set - In create/update request: optional',
          ),
        ),
      ),
      testExecutionMatrixId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'TestExecution Matrix ID that the TestExecutionService uses. - In response: present if set by create - In create: optional - In update: never set',
          ),
        ),
      ),
    }),
  )
  .output(ExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}',
    tags: ['projects'],
    description:
      'Gets an Execution. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the Execution does not exist',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(ExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionId = os
  .route({
    method: 'PATCH',
    path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}',
    tags: ['projects'],
    description:
      'Updates an existing Execution with the supplied partial entity. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - FAILED_PRECONDITION - if the requested state transition is illegal - NOT_FOUND - if the containing History does not exist',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      requestId: v.optional(v.string()),
      completionTime: v.optional(TimestampSchema),
      creationTime: v.optional(TimestampSchema),
      dimensionDefinitions: v.optional(
        v.pipe(
          v.array(MatrixDimensionDefinitionSchema),
          v.description(
            'The dimensions along which different steps in this execution may vary. This must remain fixed over the life of the execution. Returns INVALID_ARGUMENT if this field is set in an update request. Returns INVALID_ARGUMENT if the same name occurs in more than one dimension_definition. Returns INVALID_ARGUMENT if the size of the list is over 100. - In response: present if set by create - In create request: optional - In update request: never set',
          ),
        ),
      ),
      outcome: v.optional(OutcomeSchema),
      specification: v.optional(SpecificationSchema),
      state: v.optional(
        v.pipe(
          v.picklist(['unknownState', 'pending', 'inProgress', 'complete']),
          v.description(
            'The initial state is IN_PROGRESS. The only legal state transitions is from IN_PROGRESS to COMPLETE. A PRECONDITION_FAILED will be returned if an invalid transition is requested. The state can only be set to COMPLETE once. A FAILED_PRECONDITION will be returned if the state is set to COMPLETE multiple times. If the state is set to COMPLETE, all the in-progress steps within the execution will be set as COMPLETE. If the outcome of the step is not set, the outcome will be set to INCONCLUSIVE. - In response always set - In create/update request: optional',
          ),
        ),
      ),
      testExecutionMatrixId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'TestExecution Matrix ID that the TestExecutionService uses. - In response: present if set by create - In create: optional - In update: never set',
          ),
        ),
      ),
    }),
  )
  .output(ExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClusters =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/clusters',
      tags: ['projects'],
      description:
        'Lists Screenshot Clusters Returns the list of screenshot clusters corresponding to an execution. Screenshot clusters are created after the execution is finished. Clusters are created from a set of screenshots. Between any two screenshots, a matching score is calculated based off their metadata that determines how similar they are. Screenshots are placed in the cluster that has screens which have the highest matching scores.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ListScreenshotClustersResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterId =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/clusters/{clusterId}',
      tags: ['projects'],
      description: 'Retrieves a single screenshot cluster by its ID',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        clusterId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ScreenshotClusterSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironments =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/environments',
      tags: ['projects'],
      description:
        'Lists Environments for a given Execution. The Environments are sorted by display name. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing Execution does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListEnvironmentsResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentId =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/environments/{environmentId}',
      tags: ['projects'],
      description:
        'Gets an Environment. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the Environment does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        environmentId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EnvironmentSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdSteps = os
  .route({
    method: 'GET',
    path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps',
    tags: ['projects'],
    description:
      'Lists Steps for a given Execution. The steps are sorted by creation_time in descending order. The step_id key will be used to order the steps with the same creation_time. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - FAILED_PRECONDITION - if an argument in the request happens to be invalid; e.g. if an attempt is made to list the children of a nonexistent Step - NOT_FOUND - if the containing Execution does not exist',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListStepsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdSteps =
  os
    .route({
      method: 'POST',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps',
      tags: ['projects'],
      description:
        'Creates a Step. The returned Step will have the id set. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - FAILED_PRECONDITION - if the step is too large (more than 10Mib) - NOT_FOUND - if the containing Execution does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requestId: v.optional(v.string()),
        completionTime: v.optional(TimestampSchema),
        creationTime: v.optional(TimestampSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of this tool For example: mvn clean package -D skipTests=true - In response: present if set by create/update request - In create/update request: optional',
            ),
          ),
        ),
        deviceUsageDuration: v.optional(DurationSchema),
        dimensionValue: v.optional(
          v.pipe(
            v.array(StepDimensionValueEntrySchema),
            v.description(
              "If the execution containing this step has any dimension_definition set, then this field allows the child to specify the values of the dimensions. The keys must exactly match the dimension_definition of the execution. For example, if the execution has `dimension_definition = ['attempt', 'device']` then a step must define values for those dimensions, eg. `dimension_value = ['attempt': '1', 'device': 'Nexus 6']` If a step does not participate in one dimension of the matrix, the value for that dimension should be empty string. For example, if one of the tests is executed by a runner which does not support retries, the step could have `dimension_value = ['attempt': '', 'device': 'Nexus 6']` If the step does not participate in any dimensions of the matrix, it may leave dimension_value unset. A PRECONDITION_FAILED will be returned if any of the keys do not exist in the dimension_definition of the execution. A PRECONDITION_FAILED will be returned if another step in this execution already has the same name and dimension_value, but differs on other data fields, for example, step field is different. A PRECONDITION_FAILED will be returned if dimension_value is set, and there is a dimension_definition in the execution which is not specified as one of the keys. - In response: present if set by create - In create request: optional - In update request: never set",
            ),
          ),
        ),
        hasImages: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether any of the outputs of this step are images whose thumbnails can be fetched with ListThumbnails. - In response: always set - In create/update request: never set',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(StepLabelsEntrySchema),
            v.description(
              "Arbitrary user-supplied key/value pairs that are associated with the step. Users are responsible for managing the key namespace such that keys don't accidentally collide. An INVALID_ARGUMENT will be returned if the number of labels exceeds 100 or if the length of any of the keys or values exceeds 100 characters. - In response: always set - In create request: optional - In update request: optional; any new key/value pair will be added to the map, and any new value for an existing key will update that key's value",
            ),
          ),
        ),
        multiStep: v.optional(MultiStepSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Clean build A PRECONDITION_FAILED will be returned upon creating a new step if it shares its name and dimension_value with an existing step. If two steps represent a similar action, but have different dimension values, they should share the same name. For instance, if the same set of tests is run on two different platforms, the two steps should have the same name. - In response: always set - In create request: always set - In update request: never set',
            ),
          ),
        ),
        outcome: v.optional(OutcomeSchema),
        runDuration: v.optional(DurationSchema),
        state: v.optional(
          v.pipe(
            v.picklist(['unknownState', 'pending', 'inProgress', 'complete']),
            v.description(
              'The initial state is IN_PROGRESS. The only legal state transitions are * IN_PROGRESS -> COMPLETE A PRECONDITION_FAILED will be returned if an invalid transition is requested. It is valid to create Step with a state set to COMPLETE. The state can only be set to COMPLETE once. A PRECONDITION_FAILED will be returned if the state is set to COMPLETE multiple times. - In response: always set - In create/update request: optional',
            ),
          ),
        ),
        stepId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier within a Execution for this Step. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response: always set - In create/update request: never set',
            ),
          ),
        ),
        testExecutionStep: v.optional(TestExecutionStepSchema),
        toolExecutionStep: v.optional(ToolExecutionStepSchema),
      }),
    )
    .output(StepSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepId =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}',
      tags: ['projects'],
      description:
        'Gets a Step. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the Step does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(StepSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepId =
  os
    .route({
      method: 'PATCH',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}',
      tags: ['projects'],
      description:
        'Updates an existing Step with the supplied partial entity. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write project - INVALID_ARGUMENT - if the request is malformed - FAILED_PRECONDITION - if the requested state transition is illegal (e.g try to upload a duplicate xml file), if the updated step is too large (more than 10Mib) - NOT_FOUND - if the containing Execution does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requestId: v.optional(v.string()),
        completionTime: v.optional(TimestampSchema),
        creationTime: v.optional(TimestampSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of this tool For example: mvn clean package -D skipTests=true - In response: present if set by create/update request - In create/update request: optional',
            ),
          ),
        ),
        deviceUsageDuration: v.optional(DurationSchema),
        dimensionValue: v.optional(
          v.pipe(
            v.array(StepDimensionValueEntrySchema),
            v.description(
              "If the execution containing this step has any dimension_definition set, then this field allows the child to specify the values of the dimensions. The keys must exactly match the dimension_definition of the execution. For example, if the execution has `dimension_definition = ['attempt', 'device']` then a step must define values for those dimensions, eg. `dimension_value = ['attempt': '1', 'device': 'Nexus 6']` If a step does not participate in one dimension of the matrix, the value for that dimension should be empty string. For example, if one of the tests is executed by a runner which does not support retries, the step could have `dimension_value = ['attempt': '', 'device': 'Nexus 6']` If the step does not participate in any dimensions of the matrix, it may leave dimension_value unset. A PRECONDITION_FAILED will be returned if any of the keys do not exist in the dimension_definition of the execution. A PRECONDITION_FAILED will be returned if another step in this execution already has the same name and dimension_value, but differs on other data fields, for example, step field is different. A PRECONDITION_FAILED will be returned if dimension_value is set, and there is a dimension_definition in the execution which is not specified as one of the keys. - In response: present if set by create - In create request: optional - In update request: never set",
            ),
          ),
        ),
        hasImages: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether any of the outputs of this step are images whose thumbnails can be fetched with ListThumbnails. - In response: always set - In create/update request: never set',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(StepLabelsEntrySchema),
            v.description(
              "Arbitrary user-supplied key/value pairs that are associated with the step. Users are responsible for managing the key namespace such that keys don't accidentally collide. An INVALID_ARGUMENT will be returned if the number of labels exceeds 100 or if the length of any of the keys or values exceeds 100 characters. - In response: always set - In create request: optional - In update request: optional; any new key/value pair will be added to the map, and any new value for an existing key will update that key's value",
            ),
          ),
        ),
        multiStep: v.optional(MultiStepSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Clean build A PRECONDITION_FAILED will be returned upon creating a new step if it shares its name and dimension_value with an existing step. If two steps represent a similar action, but have different dimension values, they should share the same name. For instance, if the same set of tests is run on two different platforms, the two steps should have the same name. - In response: always set - In create request: always set - In update request: never set',
            ),
          ),
        ),
        outcome: v.optional(OutcomeSchema),
        runDuration: v.optional(DurationSchema),
        state: v.optional(
          v.pipe(
            v.picklist(['unknownState', 'pending', 'inProgress', 'complete']),
            v.description(
              'The initial state is IN_PROGRESS. The only legal state transitions are * IN_PROGRESS -> COMPLETE A PRECONDITION_FAILED will be returned if an invalid transition is requested. It is valid to create Step with a state set to COMPLETE. The state can only be set to COMPLETE once. A PRECONDITION_FAILED will be returned if the state is set to COMPLETE multiple times. - In response: always set - In create/update request: optional',
            ),
          ),
        ),
        testExecutionStep: v.optional(TestExecutionStepSchema),
        toolExecutionStep: v.optional(ToolExecutionStepSchema),
      }),
    )
    .output(StepSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummary =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfMetricsSummary',
      tags: ['projects'],
      description:
        'Retrieves a PerfMetricsSummary. May return any of the following error code(s): - NOT_FOUND - The specified PerfMetricsSummary does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(PerfMetricsSummarySchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummary =
  os
    .route({
      method: 'POST',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfMetricsSummary',
      tags: ['projects'],
      description:
        'Creates a PerfMetricsSummary resource. Returns the existing one if it has already been created. May return any of the following error code(s): - NOT_FOUND - The containing Step does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appStartTime: v.optional(AppStartTimeSchema),
        graphicsStats: v.optional(GraphicsStatsSchema),
        perfEnvironment: v.optional(PerfEnvironmentSchema),
        perfMetrics: v.optional(
          v.pipe(
            v.array(
              v.picklist(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics']),
            ),
            v.description('Set of resource collected'),
          ),
        ),
      }),
    )
    .output(PerfMetricsSummarySchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeries =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries',
      tags: ['projects'],
      description:
        'Lists PerfSampleSeries for a given Step. The request provides an optional filter which specifies one or more PerfMetricsType to include in the result; if none returns all. The resulting PerfSampleSeries are sorted by ids. May return any of the following canonical error codes: - NOT_FOUND - The containing Step does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics']),
            ),
          ),
        ),
      }),
    )
    .output(ListPerfSampleSeriesResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeries =
  os
    .route({
      method: 'POST',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries',
      tags: ['projects'],
      description:
        'Creates a PerfSampleSeries. May return any of the following error code(s): - ALREADY_EXISTS - PerfMetricSummary already exists for the given Step - NOT_FOUND - The containing Step does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        basicPerfSampleSeries: v.optional(BasicPerfSampleSeriesSchema),
        sampleSeriesId: v.optional(
          v.pipe(v.string(), v.description('A sample series id @OutputOnly')),
        ),
      }),
    )
    .output(PerfSampleSeriesSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesId =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries/{sampleSeriesId}',
      tags: ['projects'],
      description:
        'Gets a PerfSampleSeries. May return any of the following error code(s): - NOT_FOUND - The specified PerfSampleSeries does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        sampleSeriesId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(PerfSampleSeriesSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamples =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries/{sampleSeriesId}/samples',
      tags: ['projects'],
      description:
        'Lists the Performance Samples of a given Sample Series - The list results are sorted by timestamps ascending - The default page size is 500 samples; and maximum size allowed 5000 - The response token indicates the last returned PerfSample timestamp - When the results size exceeds the page size, submit a subsequent request including the page token to return the rest of the samples up to the page limit May return any of the following canonical error codes: - OUT_OF_RANGE - The specified request page_token is out of valid range - NOT_FOUND - The containing PerfSampleSeries does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        sampleSeriesId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPerfSamplesResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreate =
  os
    .route({
      method: 'POST',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries/{sampleSeriesId}/samples:batchCreate',
      tags: ['projects'],
      description:
        'Creates a batch of PerfSamples - a client can submit multiple batches of Perf Samples through repeated calls to this method in order to split up a large request payload - duplicates and existing timestamp entries will be ignored. - the batch operation may partially succeed - the set of elements successfully inserted is returned in the response (omits items which already existed in the database). May return any of the following canonical error codes: - NOT_FOUND - The containing PerfSampleSeries does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        sampleSeriesId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        perfSamples: v.optional(
          v.pipe(
            v.array(PerfSampleSchema),
            v.description(
              'The set of PerfSamples to create should not include existing timestamps',
            ),
          ),
        ),
      }),
    )
    .output(BatchCreatePerfSamplesResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCases =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/testCases',
      tags: ['projects'],
      description:
        'Lists Test Cases attached to a Step. Experimental test cases API. Still in active development. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing Step does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTestCasesResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseId =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/testCases/{testCaseId}',
      tags: ['projects'],
      description:
        'Gets details of a Test Case for a Step. Experimental test cases API. Still in active development. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing Test Case does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        testCaseId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(TestCaseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnails =
  os
    .route({
      method: 'GET',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/thumbnails',
      tags: ['projects'],
      description:
        'Lists thumbnails of images attached to a step. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read from the project, or from any of the images - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the step does not exist, or if any of the images do not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListStepThumbnailsResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPublishXunitXmlFiles =
  os
    .route({
      method: 'POST',
      path: '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}:publishXunitXmlFiles',
      tags: ['projects'],
      description:
        'Publish xml files to an existing Step. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write project - INVALID_ARGUMENT - if the request is malformed - FAILED_PRECONDITION - if the requested state transition is illegal, e.g. try to upload a duplicate xml file or a file too large. - NOT_FOUND - if the containing Execution does not exist',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        historyId: v.string(),
        executionId: v.string(),
        stepId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        xunitXmlFiles: v.optional(
          v.pipe(
            v.array(FileReferenceSchema),
            v.description(
              'URI of the Xunit XML files to publish. The maximum size of the file this reference is pointing to is 50MB. Required.',
            ),
          ),
        ),
      }),
    )
    .output(StepSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3ProjectsProjectIdSettings = os
  .route({
    method: 'GET',
    path: '/toolresults/v1beta3/projects/{projectId}/settings',
    tags: ['projects'],
    description:
      'Gets the Tool Results settings for a project. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read from project',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(ProjectSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToolresultsV1beta3ProjectsProjectIdInitializeSettings = os
  .route({
    method: 'POST',
    path: '/toolresults/v1beta3/projects/{projectId}:initializeSettings',
    tags: ['projects'],
    description:
      "Creates resources for settings which have not yet been set. Currently, this creates a single resource: a Google Cloud Storage bucket, to be used as the default bucket for this project. The bucket is created in an FTL-own storage project. Except for in rare cases, calling this method in parallel from multiple clients will only create a single bucket. In order to avoid unnecessary storage charges, the bucket is configured to automatically delete objects older than 90 days. The bucket is created with the following permissions: - Owner access for owners of central storage project (FTL-owned) - Writer access for owners/editors of customer project - Reader access for viewers of customer project The default ACL on objects created in the bucket is: - Owner access for owners of central storage project - Reader access for owners/editors/viewers of customer project See Google Cloud Storage documentation for more details. If there is already a default bucket set and the project can access the bucket, this call does nothing. However, if the project doesn't have the permission to access the bucket or the bucket is deleted, a new bucket will be created. May return any canonical error codes, including the following: - PERMISSION_DENIED - if the user is not authorized to write to project - Any error code raised by Google Cloud Storage",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(ProjectSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolresultsV1beta3NameAccessibilityClusters = os
  .route({
    method: 'GET',
    path: '/toolresults/v1beta3/{name}:accessibilityClusters',
    tags: ['projects'],
    description:
      'Lists accessibility clusters for a given Step May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - FAILED_PRECONDITION - if an argument in the request happens to be invalid; e.g. if the locale format is incorrect - NOT_FOUND - if the containing Step does not exist',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      locale: v.optional(v.string()),
    }),
  )
  .output(ListStepAccessibilityClustersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
