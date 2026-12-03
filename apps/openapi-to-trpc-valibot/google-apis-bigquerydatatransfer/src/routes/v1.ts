import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(TransferRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        authorizationCode: v.optional(v.string()),
        serviceAccountName: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        versionInfo: v.optional(v.string()),
        dataRefreshWindowDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of days to look back to automatically refresh the data. For example, if `data_refresh_window_days = 10`, then every day BigQuery reingests data for [today-10, today-1], rather than ingesting data for just [today-1]. Only valid if the data source supports the feature. Set the value to 0 to use the default value.',
            ),
          ),
        ),
        dataSourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Data source ID. This cannot be changed once data transfer is created. The full list of available data source IDs can be returned through an API call: https://cloud.google.com/bigquery-transfer/docs/reference/datatransfer/rest/v1/projects.locations.dataSources/list',
            ),
          ),
        ),
        datasetRegion: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Region in which BigQuery dataset is located.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        destinationDatasetId: v.optional(
          v.pipe(v.string(), v.description('The BigQuery target dataset id.')),
        ),
        disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is this config disabled. When set to true, no runs are scheduled for a given transfer.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('User specified display name for the data transfer.')),
        ),
        emailPreferences: v.optional(
          v.pipe(
            EmailPreferencesSchema,
            v.description(
              'Email notifications will be sent according to these preferences to the email address of the user who owns this transfer config.',
            ),
          ),
        ),
        nextRunTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Next time when data transfer will run.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        notificationPubsubTopic: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
            ),
          ),
        ),
        ownerInfo: v.optional(
          v.pipe(
            UserInfoSchema,
            v.description(
              'Output only. Information about the user whose credentials are used to transfer data. Populated only for `transferConfigs.get` requests. In case the user information is not available, this field will not be populated.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
            v.description(
              "Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
            ),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Data transfer schedule. If the data source does not support a custom schedule, this should be empty. If it is empty, the default value for the data source will be used. The specified times are in UTC. Examples of valid format: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`. See more explanation about the format here: https://cloud.google.com/appengine/docs/flexible/python/scheduling-jobs-with-cron-yaml#the_schedule_format NOTE: The minimum interval time between recurring transfers depends on the data source; refer to the documentation for your data source.',
            ),
          ),
        ),
        scheduleOptions: v.optional(
          v.pipe(
            ScheduleOptionsSchema,
            v.description('Options customizing the data transfer schedule.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'TRANSFER_STATE_UNSPECIFIED',
              'PENDING',
              'RUNNING',
              'SUCCEEDED',
              'FAILED',
              'CANCELLED',
            ]),
            v.description('Output only. State of the most recently updated transfer run.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Data transfer modification time. Ignored by server on input.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. Unique ID of the user on whose behalf transfer is done.'),
          ),
        ),
      }),
    )
    .output(TransferConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCheckValidCreds: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(CheckValidCredsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameEnrollDataSources: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        dataSourceIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Data sources that are enrolled. It is required to provide at least one data source id.',
            ),
          ),
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataSources: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListDataSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuns: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        runAttempt: v.optional(v.picklist(['RUN_ATTEMPT_UNSPECIFIED', 'LATEST'])),
        states: v.optional(
          v.array(
            v.picklist([
              'TRANSFER_STATE_UNSPECIFIED',
              'PENDING',
              'RUNNING',
              'SUCCEEDED',
              'FAILED',
              'CANCELLED',
            ]),
          ),
        ),
      }),
    )
    .output(ListTransferRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTransferConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        dataSourceIds: v.optional(v.array(v.string())),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTransferConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTransferConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        authorizationCode: v.optional(v.string()),
        serviceAccountName: v.optional(v.string()),
        versionInfo: v.optional(v.string()),
        dataRefreshWindowDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of days to look back to automatically refresh the data. For example, if `data_refresh_window_days = 10`, then every day BigQuery reingests data for [today-10, today-1], rather than ingesting data for just [today-1]. Only valid if the data source supports the feature. Set the value to 0 to use the default value.',
            ),
          ),
        ),
        dataSourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Data source ID. This cannot be changed once data transfer is created. The full list of available data source IDs can be returned through an API call: https://cloud.google.com/bigquery-transfer/docs/reference/datatransfer/rest/v1/projects.locations.dataSources/list',
            ),
          ),
        ),
        datasetRegion: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Region in which BigQuery dataset is located.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        destinationDatasetId: v.optional(
          v.pipe(v.string(), v.description('The BigQuery target dataset id.')),
        ),
        disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is this config disabled. When set to true, no runs are scheduled for a given transfer.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('User specified display name for the data transfer.')),
        ),
        emailPreferences: v.optional(
          v.pipe(
            EmailPreferencesSchema,
            v.description(
              'Email notifications will be sent according to these preferences to the email address of the user who owns this transfer config.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name of the transfer config. Transfer config names have the form `projects/{project_id}/locations/{region}/transferConfigs/{config_id}`. Where `config_id` is usually a uuid, even though it is not guaranteed or required. The name is ignored when creating a transfer config.',
            ),
          ),
        ),
        nextRunTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Next time when data transfer will run.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        notificationPubsubTopic: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
            ),
          ),
        ),
        ownerInfo: v.optional(
          v.pipe(
            UserInfoSchema,
            v.description(
              'Output only. Information about the user whose credentials are used to transfer data. Populated only for `transferConfigs.get` requests. In case the user information is not available, this field will not be populated.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
            v.description(
              "Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
            ),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Data transfer schedule. If the data source does not support a custom schedule, this should be empty. If it is empty, the default value for the data source will be used. The specified times are in UTC. Examples of valid format: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`. See more explanation about the format here: https://cloud.google.com/appengine/docs/flexible/python/scheduling-jobs-with-cron-yaml#the_schedule_format NOTE: The minimum interval time between recurring transfers depends on the data source; refer to the documentation for your data source.',
            ),
          ),
        ),
        scheduleOptions: v.optional(
          v.pipe(
            ScheduleOptionsSchema,
            v.description('Options customizing the data transfer schedule.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'TRANSFER_STATE_UNSPECIFIED',
              'PENDING',
              'RUNNING',
              'SUCCEEDED',
              'FAILED',
              'CANCELLED',
            ]),
            v.description('Output only. State of the most recently updated transfer run.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Data transfer modification time. Ignored by server on input.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. Unique ID of the user on whose behalf transfer is done.'),
          ),
        ),
      }),
    )
    .output(TransferConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTransferLogs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        messageTypes: v.optional(
          v.array(v.picklist(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR'])),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTransferLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentScheduleRuns: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`.',
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`.',
            ),
          ),
        ),
      }),
    )
    .output(ScheduleTransferRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentStartManualRuns: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        requestedRunTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
            ),
          ),
        ),
        requestedTimeRange: v.optional(
          v.pipe(
            TimeRangeSchema,
            v.description('Time range for the transfer runs that should be started.'),
          ),
        ),
      }),
    )
    .output(StartManualTransferRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
