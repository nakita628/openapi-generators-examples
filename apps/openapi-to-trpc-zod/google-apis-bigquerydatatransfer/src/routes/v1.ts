import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CheckValidCredsResponseSchema,
  EmailPreferencesSchema,
  EmptySchema,
  ListDataSourcesResponseSchema,
  ListLocationsResponseSchema,
  ListTransferConfigsResponseSchema,
  ListTransferLogsResponseSchema,
  ListTransferRunsResponseSchema,
  ScheduleOptionsSchema,
  ScheduleTransferRunsResponseSchema,
  StartManualTransferRunsResponseSchema,
  TimeRangeSchema,
  TransferConfigSchema,
  TransferRunSchema,
  UserInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(TransferRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        authorizationCode: z.string().exactOptional(),
        serviceAccountName: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        versionInfo: z.string().exactOptional(),
        dataRefreshWindowDays: z
          .int32()
          .meta({
            description:
              'The number of days to look back to automatically refresh the data. For example, if `data_refresh_window_days = 10`, then every day BigQuery reingests data for [today-10, today-1], rather than ingesting data for just [today-1]. Only valid if the data source supports the feature. Set the value to 0 to use the default value.',
          })
          .exactOptional(),
        dataSourceId: z
          .string()
          .meta({
            description:
              'Data source ID. This cannot be changed once data transfer is created. The full list of available data source IDs can be returned through an API call: https://cloud.google.com/bigquery-transfer/docs/reference/datatransfer/rest/v1/projects.locations.dataSources/list',
          })
          .exactOptional(),
        datasetRegion: z
          .string()
          .meta({
            description: 'Output only. Region in which BigQuery dataset is located.',
            readOnly: true,
          })
          .exactOptional(),
        destinationDatasetId: z
          .string()
          .meta({ description: 'The BigQuery target dataset id.' })
          .exactOptional(),
        disabled: z
          .boolean()
          .meta({
            description:
              'Is this config disabled. When set to true, no runs are scheduled for a given transfer.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User specified display name for the data transfer.' })
          .exactOptional(),
        emailPreferences: EmailPreferencesSchema.meta({
          description:
            'Email notifications will be sent according to these preferences to the email address of the user who owns this transfer config.',
        }).exactOptional(),
        nextRunTime: z
          .string()
          .meta({
            description: 'Output only. Next time when data transfer will run.',
            readOnly: true,
          })
          .exactOptional(),
        notificationPubsubTopic: z
          .string()
          .meta({
            description:
              'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
          })
          .exactOptional(),
        ownerInfo: UserInfoSchema.meta({
          description:
            'Output only. Information about the user whose credentials are used to transfer data. Populated only for `transferConfigs.get` requests. In case the user information is not available, this field will not be populated.',
          readOnly: true,
        }).exactOptional(),
        params: z
          .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
          .meta({
            description:
              "Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
          })
          .exactOptional(),
        schedule: z
          .string()
          .meta({
            description:
              'Data transfer schedule. If the data source does not support a custom schedule, this should be empty. If it is empty, the default value for the data source will be used. The specified times are in UTC. Examples of valid format: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`. See more explanation about the format here: https://cloud.google.com/appengine/docs/flexible/python/scheduling-jobs-with-cron-yaml#the_schedule_format NOTE: The minimum interval time between recurring transfers depends on the data source; refer to the documentation for your data source.',
          })
          .exactOptional(),
        scheduleOptions: ScheduleOptionsSchema.meta({
          description: 'Options customizing the data transfer schedule.',
        }).exactOptional(),
        state: z
          .enum([
            'TRANSFER_STATE_UNSPECIFIED',
            'PENDING',
            'RUNNING',
            'SUCCEEDED',
            'FAILED',
            'CANCELLED',
          ])
          .meta({
            description: 'Output only. State of the most recently updated transfer run.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. Data transfer modification time. Ignored by server on input.',
            readOnly: true,
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description: 'Deprecated. Unique ID of the user on whose behalf transfer is done.',
          })
          .exactOptional(),
      }),
    )
    .output(TransferConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCheckValidCreds: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(CheckValidCredsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameEnrollDataSources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        dataSourceIds: z
          .array(z.string())
          .meta({
            description:
              'Data sources that are enrolled. It is required to provide at least one data source id.',
          })
          .exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataSources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDataSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuns: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        runAttempt: z.enum(['RUN_ATTEMPT_UNSPECIFIED', 'LATEST']).exactOptional(),
        states: z
          .array(
            z.enum([
              'TRANSFER_STATE_UNSPECIFIED',
              'PENDING',
              'RUNNING',
              'SUCCEEDED',
              'FAILED',
              'CANCELLED',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(ListTransferRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTransferConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        dataSourceIds: z.array(z.string()).exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTransferConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTransferConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        authorizationCode: z.string().exactOptional(),
        serviceAccountName: z.string().exactOptional(),
        versionInfo: z.string().exactOptional(),
        dataRefreshWindowDays: z
          .int32()
          .meta({
            description:
              'The number of days to look back to automatically refresh the data. For example, if `data_refresh_window_days = 10`, then every day BigQuery reingests data for [today-10, today-1], rather than ingesting data for just [today-1]. Only valid if the data source supports the feature. Set the value to 0 to use the default value.',
          })
          .exactOptional(),
        dataSourceId: z
          .string()
          .meta({
            description:
              'Data source ID. This cannot be changed once data transfer is created. The full list of available data source IDs can be returned through an API call: https://cloud.google.com/bigquery-transfer/docs/reference/datatransfer/rest/v1/projects.locations.dataSources/list',
          })
          .exactOptional(),
        datasetRegion: z
          .string()
          .meta({
            description: 'Output only. Region in which BigQuery dataset is located.',
            readOnly: true,
          })
          .exactOptional(),
        destinationDatasetId: z
          .string()
          .meta({ description: 'The BigQuery target dataset id.' })
          .exactOptional(),
        disabled: z
          .boolean()
          .meta({
            description:
              'Is this config disabled. When set to true, no runs are scheduled for a given transfer.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User specified display name for the data transfer.' })
          .exactOptional(),
        emailPreferences: EmailPreferencesSchema.meta({
          description:
            'Email notifications will be sent according to these preferences to the email address of the user who owns this transfer config.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the transfer config. Transfer config names have the form `projects/{project_id}/locations/{region}/transferConfigs/{config_id}`. Where `config_id` is usually a uuid, even though it is not guaranteed or required. The name is ignored when creating a transfer config.',
          })
          .exactOptional(),
        nextRunTime: z
          .string()
          .meta({
            description: 'Output only. Next time when data transfer will run.',
            readOnly: true,
          })
          .exactOptional(),
        notificationPubsubTopic: z
          .string()
          .meta({
            description:
              'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
          })
          .exactOptional(),
        ownerInfo: UserInfoSchema.meta({
          description:
            'Output only. Information about the user whose credentials are used to transfer data. Populated only for `transferConfigs.get` requests. In case the user information is not available, this field will not be populated.',
          readOnly: true,
        }).exactOptional(),
        params: z
          .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
          .meta({
            description:
              "Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
          })
          .exactOptional(),
        schedule: z
          .string()
          .meta({
            description:
              'Data transfer schedule. If the data source does not support a custom schedule, this should be empty. If it is empty, the default value for the data source will be used. The specified times are in UTC. Examples of valid format: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`. See more explanation about the format here: https://cloud.google.com/appengine/docs/flexible/python/scheduling-jobs-with-cron-yaml#the_schedule_format NOTE: The minimum interval time between recurring transfers depends on the data source; refer to the documentation for your data source.',
          })
          .exactOptional(),
        scheduleOptions: ScheduleOptionsSchema.meta({
          description: 'Options customizing the data transfer schedule.',
        }).exactOptional(),
        state: z
          .enum([
            'TRANSFER_STATE_UNSPECIFIED',
            'PENDING',
            'RUNNING',
            'SUCCEEDED',
            'FAILED',
            'CANCELLED',
          ])
          .meta({
            description: 'Output only. State of the most recently updated transfer run.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. Data transfer modification time. Ignored by server on input.',
            readOnly: true,
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description: 'Deprecated. Unique ID of the user on whose behalf transfer is done.',
          })
          .exactOptional(),
      }),
    )
    .output(TransferConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTransferLogs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        messageTypes: z
          .array(z.enum(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR']))
          .exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTransferLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentScheduleRuns: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        endTime: z
          .string()
          .meta({
            description:
              'Required. End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`.',
          })
          .exactOptional(),
        startTime: z
          .string()
          .meta({
            description:
              'Required. Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`.',
          })
          .exactOptional(),
      }),
    )
    .output(ScheduleTransferRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentStartManualRuns: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        requestedRunTime: z
          .string()
          .meta({
            description:
              'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
          })
          .exactOptional(),
        requestedTimeRange: TimeRangeSchema.meta({
          description: 'Time range for the transfer runs that should be started.',
        }).exactOptional(),
      }),
    )
    .output(StartManualTransferRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
