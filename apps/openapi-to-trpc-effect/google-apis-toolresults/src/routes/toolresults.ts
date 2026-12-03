import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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

const t = initTRPC.create()

export const toolresultsRouter = t.router({
  getToolresultsV1beta3ProjectsProjectIdHistories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          filterByName: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListHistoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolresultsV1beta3ProjectsProjectIdHistories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          requestId: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A short human-readable (plain text) name to display in the UI. Maximum of 100 characters. - In response: present if set during create. - In create request: optional',
            }),
          ),
          historyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier within a project for this History. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create request: never set',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A name to uniquely identify a history within a project. Maximum of 200 characters. - In response always set - In create request: always set',
            }),
          ),
          testPlatform: Schema.optionalKey(
            Schema.Literals(['unknownPlatform', 'android', 'ios']).annotate({
              description:
                'The platform of the test history. - In response: always set. Returns the platform of the last execution if unknown.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          historyId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          historyId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListExecutionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          historyId: Schema.String,
          requestId: Schema.optionalKey(Schema.String),
          completionTime: Schema.optionalKey(
            TimestampSchema.annotate({
              description:
                'The time when the Execution status transitioned to COMPLETE. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
            }),
          ),
          creationTime: Schema.optionalKey(
            TimestampSchema.annotate({
              description:
                'The time when the Execution was created. This value will be set automatically when CreateExecution is called. - In response: always set - In create/update request: never set',
            }),
          ),
          dimensionDefinitions: Schema.optionalKey(
            Schema.Array(MatrixDimensionDefinitionSchema).annotate({
              description:
                'The dimensions along which different steps in this execution may vary. This must remain fixed over the life of the execution. Returns INVALID_ARGUMENT if this field is set in an update request. Returns INVALID_ARGUMENT if the same name occurs in more than one dimension_definition. Returns INVALID_ARGUMENT if the size of the list is over 100. - In response: present if set by create - In create request: optional - In update request: never set',
            }),
          ),
          executionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier within a History for this Execution. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create/update request: never set',
            }),
          ),
          outcome: Schema.optionalKey(
            OutcomeSchema.annotate({
              description:
                'Classify the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
            }),
          ),
          specification: Schema.optionalKey(
            SpecificationSchema.annotate({
              description:
                'Lightweight information about execution request. - In response: present if set by create - In create: optional - In update: optional',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['unknownState', 'pending', 'inProgress', 'complete']).annotate({
              description:
                'The initial state is IN_PROGRESS. The only legal state transitions is from IN_PROGRESS to COMPLETE. A PRECONDITION_FAILED will be returned if an invalid transition is requested. The state can only be set to COMPLETE once. A FAILED_PRECONDITION will be returned if the state is set to COMPLETE multiple times. If the state is set to COMPLETE, all the in-progress steps within the execution will be set as COMPLETE. If the outcome of the step is not set, the outcome will be set to INCONCLUSIVE. - In response always set - In create/update request: optional',
            }),
          ),
          testExecutionMatrixId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'TestExecution Matrix ID that the TestExecutionService uses. - In response: present if set by create - In create: optional - In update: never set',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          historyId: Schema.String,
          executionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecutionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          historyId: Schema.String,
          executionId: Schema.String,
          requestId: Schema.optionalKey(Schema.String),
          completionTime: Schema.optionalKey(
            TimestampSchema.annotate({
              description:
                'The time when the Execution status transitioned to COMPLETE. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
            }),
          ),
          creationTime: Schema.optionalKey(
            TimestampSchema.annotate({
              description:
                'The time when the Execution was created. This value will be set automatically when CreateExecution is called. - In response: always set - In create/update request: never set',
            }),
          ),
          dimensionDefinitions: Schema.optionalKey(
            Schema.Array(MatrixDimensionDefinitionSchema).annotate({
              description:
                'The dimensions along which different steps in this execution may vary. This must remain fixed over the life of the execution. Returns INVALID_ARGUMENT if this field is set in an update request. Returns INVALID_ARGUMENT if the same name occurs in more than one dimension_definition. Returns INVALID_ARGUMENT if the size of the list is over 100. - In response: present if set by create - In create request: optional - In update request: never set',
            }),
          ),
          outcome: Schema.optionalKey(
            OutcomeSchema.annotate({
              description:
                'Classify the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
            }),
          ),
          specification: Schema.optionalKey(
            SpecificationSchema.annotate({
              description:
                'Lightweight information about execution request. - In response: present if set by create - In create: optional - In update: optional',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['unknownState', 'pending', 'inProgress', 'complete']).annotate({
              description:
                'The initial state is IN_PROGRESS. The only legal state transitions is from IN_PROGRESS to COMPLETE. A PRECONDITION_FAILED will be returned if an invalid transition is requested. The state can only be set to COMPLETE once. A FAILED_PRECONDITION will be returned if the state is set to COMPLETE multiple times. If the state is set to COMPLETE, all the in-progress steps within the execution will be set as COMPLETE. If the outcome of the step is not set, the outcome will be set to INCONCLUSIVE. - In response always set - In create/update request: optional',
            }),
          ),
          testExecutionMatrixId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'TestExecution Matrix ID that the TestExecutionService uses. - In response: present if set by create - In create: optional - In update: never set',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          historyId: Schema.String,
          executionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListScreenshotClustersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            clusterId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ScreenshotClusterSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pageToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ListEnvironmentsResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            environmentId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(EnvironmentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdSteps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          historyId: Schema.String,
          executionId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStepsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdSteps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          historyId: Schema.String,
          executionId: Schema.String,
          requestId: Schema.optionalKey(Schema.String),
          completionTime: Schema.optionalKey(
            TimestampSchema.annotate({
              description:
                'The time when the step status was set to complete. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
            }),
          ),
          creationTime: Schema.optionalKey(
            TimestampSchema.annotate({
              description:
                'The time when the step was created. - In response: always set - In create/update request: never set',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A description of this tool For example: mvn clean package -D skipTests=true - In response: present if set by create/update request - In create/update request: optional',
            }),
          ),
          deviceUsageDuration: Schema.optionalKey(
            DurationSchema.annotate({
              description:
                "How much the device resource is used to perform the test. This is the device usage used for billing purpose, which is different from the run_duration, for example, infrastructure failure won't be charged for device usage. PRECONDITION_FAILED will be returned if one attempts to set a device_usage on a step which already has this field set. - In response: present if previously set. - In create request: optional - In update request: optional",
            }),
          ),
          dimensionValue: Schema.optionalKey(
            Schema.Array(StepDimensionValueEntrySchema).annotate({
              description:
                "If the execution containing this step has any dimension_definition set, then this field allows the child to specify the values of the dimensions. The keys must exactly match the dimension_definition of the execution. For example, if the execution has `dimension_definition = ['attempt', 'device']` then a step must define values for those dimensions, eg. `dimension_value = ['attempt': '1', 'device': 'Nexus 6']` If a step does not participate in one dimension of the matrix, the value for that dimension should be empty string. For example, if one of the tests is executed by a runner which does not support retries, the step could have `dimension_value = ['attempt': '', 'device': 'Nexus 6']` If the step does not participate in any dimensions of the matrix, it may leave dimension_value unset. A PRECONDITION_FAILED will be returned if any of the keys do not exist in the dimension_definition of the execution. A PRECONDITION_FAILED will be returned if another step in this execution already has the same name and dimension_value, but differs on other data fields, for example, step field is different. A PRECONDITION_FAILED will be returned if dimension_value is set, and there is a dimension_definition in the execution which is not specified as one of the keys. - In response: present if set by create - In create request: optional - In update request: never set",
            }),
          ),
          hasImages: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether any of the outputs of this step are images whose thumbnails can be fetched with ListThumbnails. - In response: always set - In create/update request: never set',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Array(StepLabelsEntrySchema).annotate({
              description:
                "Arbitrary user-supplied key/value pairs that are associated with the step. Users are responsible for managing the key namespace such that keys don't accidentally collide. An INVALID_ARGUMENT will be returned if the number of labels exceeds 100 or if the length of any of the keys or values exceeds 100 characters. - In response: always set - In create request: optional - In update request: optional; any new key/value pair will be added to the map, and any new value for an existing key will update that key's value",
            }),
          ),
          multiStep: Schema.optionalKey(
            MultiStepSchema.annotate({
              description:
                "Details when multiple steps are run with the same configuration as a group. These details can be used identify which group this step is part of. It also identifies the groups 'primary step' which indexes all the group members. - In response: present if previously set. - In create request: optional, set iff this step was performed more than once. - In update request: optional",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Clean build A PRECONDITION_FAILED will be returned upon creating a new step if it shares its name and dimension_value with an existing step. If two steps represent a similar action, but have different dimension values, they should share the same name. For instance, if the same set of tests is run on two different platforms, the two steps should have the same name. - In response: always set - In create request: always set - In update request: never set',
            }),
          ),
          outcome: Schema.optionalKey(
            OutcomeSchema.annotate({
              description:
                'Classification of the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
            }),
          ),
          runDuration: Schema.optionalKey(
            DurationSchema.annotate({
              description:
                'How long it took for this step to run. If unset, this is set to the difference between creation_time and completion_time when the step is set to the COMPLETE state. In some cases, it is appropriate to set this value separately: For instance, if a step is created, but the operation it represents is queued for a few minutes before it executes, it would be appropriate not to include the time spent queued in its run_duration. PRECONDITION_FAILED will be returned if one attempts to set a run_duration on a step which already has this field set. - In response: present if previously set; always present on COMPLETE step - In create request: optional - In update request: optional',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['unknownState', 'pending', 'inProgress', 'complete']).annotate({
              description:
                'The initial state is IN_PROGRESS. The only legal state transitions are * IN_PROGRESS -> COMPLETE A PRECONDITION_FAILED will be returned if an invalid transition is requested. It is valid to create Step with a state set to COMPLETE. The state can only be set to COMPLETE once. A PRECONDITION_FAILED will be returned if the state is set to COMPLETE multiple times. - In response: always set - In create/update request: optional',
            }),
          ),
          stepId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier within a Execution for this Step. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response: always set - In create/update request: never set',
            }),
          ),
          testExecutionStep: Schema.optionalKey(
            TestExecutionStepSchema.annotate({ description: 'An execution of a test runner.' }),
          ),
          toolExecutionStep: Schema.optionalKey(
            ToolExecutionStepSchema.annotate({
              description: "An execution of a tool (used for steps we don't explicitly support).",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(StepSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            requestId: Schema.optionalKey(Schema.String),
            completionTime: Schema.optionalKey(
              TimestampSchema.annotate({
                description:
                  'The time when the step status was set to complete. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
              }),
            ),
            creationTime: Schema.optionalKey(
              TimestampSchema.annotate({
                description:
                  'The time when the step was created. - In response: always set - In create/update request: never set',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A description of this tool For example: mvn clean package -D skipTests=true - In response: present if set by create/update request - In create/update request: optional',
              }),
            ),
            deviceUsageDuration: Schema.optionalKey(
              DurationSchema.annotate({
                description:
                  "How much the device resource is used to perform the test. This is the device usage used for billing purpose, which is different from the run_duration, for example, infrastructure failure won't be charged for device usage. PRECONDITION_FAILED will be returned if one attempts to set a device_usage on a step which already has this field set. - In response: present if previously set. - In create request: optional - In update request: optional",
              }),
            ),
            dimensionValue: Schema.optionalKey(
              Schema.Array(StepDimensionValueEntrySchema).annotate({
                description:
                  "If the execution containing this step has any dimension_definition set, then this field allows the child to specify the values of the dimensions. The keys must exactly match the dimension_definition of the execution. For example, if the execution has `dimension_definition = ['attempt', 'device']` then a step must define values for those dimensions, eg. `dimension_value = ['attempt': '1', 'device': 'Nexus 6']` If a step does not participate in one dimension of the matrix, the value for that dimension should be empty string. For example, if one of the tests is executed by a runner which does not support retries, the step could have `dimension_value = ['attempt': '', 'device': 'Nexus 6']` If the step does not participate in any dimensions of the matrix, it may leave dimension_value unset. A PRECONDITION_FAILED will be returned if any of the keys do not exist in the dimension_definition of the execution. A PRECONDITION_FAILED will be returned if another step in this execution already has the same name and dimension_value, but differs on other data fields, for example, step field is different. A PRECONDITION_FAILED will be returned if dimension_value is set, and there is a dimension_definition in the execution which is not specified as one of the keys. - In response: present if set by create - In create request: optional - In update request: never set",
              }),
            ),
            hasImages: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether any of the outputs of this step are images whose thumbnails can be fetched with ListThumbnails. - In response: always set - In create/update request: never set',
              }),
            ),
            labels: Schema.optionalKey(
              Schema.Array(StepLabelsEntrySchema).annotate({
                description:
                  "Arbitrary user-supplied key/value pairs that are associated with the step. Users are responsible for managing the key namespace such that keys don't accidentally collide. An INVALID_ARGUMENT will be returned if the number of labels exceeds 100 or if the length of any of the keys or values exceeds 100 characters. - In response: always set - In create request: optional - In update request: optional; any new key/value pair will be added to the map, and any new value for an existing key will update that key's value",
              }),
            ),
            multiStep: Schema.optionalKey(
              MultiStepSchema.annotate({
                description:
                  "Details when multiple steps are run with the same configuration as a group. These details can be used identify which group this step is part of. It also identifies the groups 'primary step' which indexes all the group members. - In response: present if previously set. - In create request: optional, set iff this step was performed more than once. - In update request: optional",
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Clean build A PRECONDITION_FAILED will be returned upon creating a new step if it shares its name and dimension_value with an existing step. If two steps represent a similar action, but have different dimension values, they should share the same name. For instance, if the same set of tests is run on two different platforms, the two steps should have the same name. - In response: always set - In create request: always set - In update request: never set',
              }),
            ),
            outcome: Schema.optionalKey(
              OutcomeSchema.annotate({
                description:
                  'Classification of the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
              }),
            ),
            runDuration: Schema.optionalKey(
              DurationSchema.annotate({
                description:
                  'How long it took for this step to run. If unset, this is set to the difference between creation_time and completion_time when the step is set to the COMPLETE state. In some cases, it is appropriate to set this value separately: For instance, if a step is created, but the operation it represents is queued for a few minutes before it executes, it would be appropriate not to include the time spent queued in its run_duration. PRECONDITION_FAILED will be returned if one attempts to set a run_duration on a step which already has this field set. - In response: present if previously set; always present on COMPLETE step - In create request: optional - In update request: optional',
              }),
            ),
            state: Schema.optionalKey(
              Schema.Literals(['unknownState', 'pending', 'inProgress', 'complete']).annotate({
                description:
                  'The initial state is IN_PROGRESS. The only legal state transitions are * IN_PROGRESS -> COMPLETE A PRECONDITION_FAILED will be returned if an invalid transition is requested. It is valid to create Step with a state set to COMPLETE. The state can only be set to COMPLETE once. A PRECONDITION_FAILED will be returned if the state is set to COMPLETE multiple times. - In response: always set - In create/update request: optional',
              }),
            ),
            testExecutionStep: Schema.optionalKey(
              TestExecutionStepSchema.annotate({ description: 'An execution of a test runner.' }),
            ),
            toolExecutionStep: Schema.optionalKey(
              ToolExecutionStepSchema.annotate({
                description: "An execution of a tool (used for steps we don't explicitly support).",
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(StepSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PerfMetricsSummarySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            appStartTime: Schema.optionalKey(AppStartTimeSchema),
            graphicsStats: Schema.optionalKey(
              GraphicsStatsSchema.annotate({
                description:
                  'Graphics statistics for the entire run. Statistics are reset at the beginning of the run and collected at the end of the run.',
              }),
            ),
            perfEnvironment: Schema.optionalKey(
              PerfEnvironmentSchema.annotate({
                description:
                  'Describes the environment in which the performance metrics were collected',
              }),
            ),
            perfMetrics: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'perfMetricTypeUnspecified',
                  'memory',
                  'cpu',
                  'network',
                  'graphics',
                ]),
              ).annotate({ description: 'Set of resource collected' }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PerfMetricsSummarySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeries:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            filter: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'perfMetricTypeUnspecified',
                  'memory',
                  'cpu',
                  'network',
                  'graphics',
                ]),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ListPerfSampleSeriesResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeries:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            basicPerfSampleSeries: Schema.optionalKey(
              BasicPerfSampleSeriesSchema.annotate({
                description: 'Basic series represented by a line chart',
              }),
            ),
            sampleSeriesId: Schema.optionalKey(
              Schema.String.annotate({ description: 'A sample series id @OutputOnly' }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PerfSampleSeriesSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            sampleSeriesId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PerfSampleSeriesSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamples:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            sampleSeriesId: Schema.String,
            pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pageToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ListPerfSamplesResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            sampleSeriesId: Schema.String,
            perfSamples: Schema.optionalKey(
              Schema.Array(PerfSampleSchema).annotate({
                description:
                  'The set of PerfSamples to create should not include existing timestamps',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(BatchCreatePerfSamplesResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCases:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pageToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ListTestCasesResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            testCaseId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(TestCaseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnails:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pageToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ListStepThumbnailsResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPublishXunitXmlFiles:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            projectId: Schema.String,
            historyId: Schema.String,
            executionId: Schema.String,
            stepId: Schema.String,
            xunitXmlFiles: Schema.optionalKey(
              Schema.Array(FileReferenceSchema).annotate({
                description:
                  'URI of the Xunit XML files to publish. The maximum size of the file this reference is pointing to is 50MB. Required.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(StepSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getToolresultsV1beta3ProjectsProjectIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolresultsV1beta3ProjectsProjectIdInitializeSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolresultsV1beta3NameAccessibilityClusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          locale: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStepAccessibilityClustersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
