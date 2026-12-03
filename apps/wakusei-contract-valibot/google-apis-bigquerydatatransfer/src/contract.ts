import { oc } from '@orpc/contract'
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
        emailPreferences: v.optional(EmailPreferencesSchema),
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
        ownerInfo: v.optional(UserInfoSchema),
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
        scheduleOptions: v.optional(ScheduleOptionsSchema),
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
        filter: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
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
      v.object({
        parent: v.string(),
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
        runAttempt: v.optional(v.picklist(['RUN_ATTEMPT_UNSPECIFIED', 'LATEST'])),
        states: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
        ),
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
      v.object({
        parent: v.string(),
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
        dataSourceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        parent: v.string(),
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
        emailPreferences: v.optional(EmailPreferencesSchema),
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
        ownerInfo: v.optional(UserInfoSchema),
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
        scheduleOptions: v.optional(ScheduleOptionsSchema),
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
      v.object({
        parent: v.string(),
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
        messageTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR'])),
          ),
        ),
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
      v.object({
        parent: v.string(),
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
      v.object({
        parent: v.string(),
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
        requestedRunTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
            ),
          ),
        ),
        requestedTimeRange: v.optional(TimeRangeSchema),
      }),
    )
    .output(StartManualTransferRunsResponseSchema),
}
