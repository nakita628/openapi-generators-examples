import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Returns information about the particular transfer run.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TransferRunSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Deletes the specified transfer run.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Updates a data transfer configuration. All fields must be set, even if they are not updated.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        emailPreferences: EmailPreferencesSchema.exactOptional(),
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
        ownerInfo: UserInfoSchema.exactOptional(),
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
        scheduleOptions: ScheduleOptionsSchema.exactOptional(),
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
    .output(TransferConfigSchema),
  getV1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema),
  postV1NameCheckValidCreds: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:checkValidCreds',
      tags: ['projects'],
      description:
        'Returns true if valid credentials exist for the given data source and requesting user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CheckValidCredsResponseSchema),
  postV1NameEnrollDataSources: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:enrollDataSources',
      tags: ['projects'],
      description:
        'Enroll data sources in a user project. This allows users to create transfer configurations for these data sources. They will also appear in the ListDataSources RPC and as such, will appear in the [BigQuery UI](https://console.cloud.google.com/bigquery), and the documents can be found in the public guide for [BigQuery Web UI](https://cloud.google.com/bigquery/bigquery-web-ui) and [Data Transfer Service](https://cloud.google.com/bigquery/docs/working-with-transfers).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dataSourceIds: z
          .array(z.string())
          .meta({
            description:
              'Data sources that are enrolled. It is required to provide at least one data source id.',
          })
          .exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1ParentDataSources: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/dataSources',
      tags: ['projects'],
      description: 'Lists supported data sources and returns their settings.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDataSourcesResponseSchema),
  getV1ParentRuns: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/runs',
      tags: ['projects'],
      description: 'Returns information about running and completed transfer runs.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        runAttempt: z.enum(['RUN_ATTEMPT_UNSPECIFIED', 'LATEST']).exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'TRANSFER_STATE_UNSPECIFIED',
                'PENDING',
                'RUNNING',
                'SUCCEEDED',
                'FAILED',
                'CANCELLED',
              ]),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(ListTransferRunsResponseSchema),
  getV1ParentTransferConfigs: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/transferConfigs',
      tags: ['projects'],
      description:
        'Returns information about all transfer configs owned by a project in the specified location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dataSourceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTransferConfigsResponseSchema),
  postV1ParentTransferConfigs: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/transferConfigs',
      tags: ['projects'],
      description: 'Creates a new data transfer configuration.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        emailPreferences: EmailPreferencesSchema.exactOptional(),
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
        ownerInfo: UserInfoSchema.exactOptional(),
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
        scheduleOptions: ScheduleOptionsSchema.exactOptional(),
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
    .output(TransferConfigSchema),
  getV1ParentTransferLogs: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/transferLogs',
      tags: ['projects'],
      description: 'Returns log messages for the transfer run.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        messageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR'])),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTransferLogsResponseSchema),
  postV1ParentScheduleRuns: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}:scheduleRuns',
      tags: ['projects'],
      description:
        'Creates transfer runs for a time range [start_time, end_time]. For each date - or whatever granularity the data source supports - in the range, one transfer run is created. Note that runs are created per UTC time in the time range. DEPRECATED: use StartManualTransferRuns instead.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(ScheduleTransferRunsResponseSchema),
  postV1ParentStartManualRuns: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}:startManualRuns',
      tags: ['projects'],
      description:
        'Start manual transfer runs to be executed now with schedule_time equal to current time. The transfer runs can be created for a time range where the run_time is between start_time (inclusive) and end_time (exclusive), or for a specific run_time.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requestedRunTime: z
          .string()
          .meta({
            description:
              'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
          })
          .exactOptional(),
        requestedTimeRange: TimeRangeSchema.exactOptional(),
      }),
    )
    .output(StartManualTransferRunsResponseSchema),
}
