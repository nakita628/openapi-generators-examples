import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AggregateBySchema,
  AggregateResponseSchema,
  ApplicationSchema,
  BucketByActivitySchema,
  BucketBySessionSchema,
  BucketByTimeSchema,
  DataPointSchema,
  DataSourceSchema,
  DataTypeSchema,
  DatasetSchema,
  DeviceSchema,
  ListDataPointChangesResponseSchema,
  ListDataSourcesResponseSchema,
  ListSessionsResponseSchema,
  SessionSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getUserIdDataSources: t.procedure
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
        userId: z.string(),
        dataTypeName: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ListDataSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdDataSources: t.procedure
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
        userId: z.string(),
        application: ApplicationSchema.meta({
          description:
            'Information about an application which feeds sensor data into the platform.',
        }).exactOptional(),
        dataQualityStandard: z
          .array(
            z.enum([
              'dataQualityUnknown',
              'dataQualityBloodPressureEsh2002',
              'dataQualityBloodPressureEsh2010',
              'dataQualityBloodPressureAami',
              'dataQualityBloodPressureBhsAA',
              'dataQualityBloodPressureBhsAB',
              'dataQualityBloodPressureBhsBA',
              'dataQualityBloodPressureBhsBB',
              'dataQualityBloodGlucoseIso151972003',
              'dataQualityBloodGlucoseIso151972013',
            ]),
          )
          .meta({
            description:
              'DO NOT POPULATE THIS FIELD. It is never populated in responses from the platform, and is ignored in queries. It will be removed in a future version entirely.',
          })
          .exactOptional(),
        dataStreamId: z
          .string()
          .meta({
            description:
              "A unique identifier for the data stream produced by this data source. The identifier includes: - The physical device's manufacturer, model, and serial number (UID). - The application's package name or name. Package name is used when the data source was created by an Android application. The developer project number is used when the data source was created by a REST client. - The data source's type. - The data source's stream name. Note that not all attributes of the data source are used as part of the stream identifier. In particular, the version of the hardware/the application isn't used. This allows us to preserve the same stream through version updates. This also means that two DataSource objects may represent the same data stream even if they're not equal. The exact format of the data stream ID created by an Android application is: type:dataType.name:application.packageName:device.manufacturer:device.model:device.uid:dataStreamName The exact format of the data stream ID created by a REST client is: type:dataType.name:developer project number:device.manufacturer:device.model:device.uid:dataStreamName When any of the optional fields that make up the data stream ID are absent, they will be omitted from the data stream ID. The minimum viable data stream ID would be: type:dataType.name:developer project number Finally, the developer project number and device UID are obfuscated when read by any REST or Android client that did not create the data source. Only the data source creator will see the developer project number in clear and normal form. This means a client will see a different set of data_stream_ids than another client with different credentials.",
          })
          .exactOptional(),
        dataStreamName: z
          .string()
          .meta({
            description:
              'The stream name uniquely identifies this particular data source among other data sources of the same type from the same underlying producer. Setting the stream name is optional, but should be done whenever an application exposes two streams for the same data type, or when a device has two equivalent sensors.',
          })
          .exactOptional(),
        dataType: DataTypeSchema.meta({
          description:
            'The data type defines the schema for a stream of data being collected by, inserted into, or queried from the Fitness API.',
        }).exactOptional(),
        device: DeviceSchema.meta({
          description:
            'Representation of an integrated device (such as a phone or a wearable) that can hold sensors.',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'An end-user visible name for this data source.' })
          .exactOptional(),
        type: z
          .enum(['raw', 'derived'])
          .meta({
            description:
              'A constant describing the type of this data source. Indicates whether this data source produces raw or derived data.',
          })
          .exactOptional(),
      }),
    )
    .output(DataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdDataSourcesDataSourceId: t.procedure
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
        userId: z.string(),
        dataSourceId: z.string(),
      }),
    )
    .output(DataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserIdDataSourcesDataSourceId: t.procedure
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
        userId: z.string(),
        dataSourceId: z.string(),
        application: ApplicationSchema.meta({
          description:
            'Information about an application which feeds sensor data into the platform.',
        }).exactOptional(),
        dataQualityStandard: z
          .array(
            z.enum([
              'dataQualityUnknown',
              'dataQualityBloodPressureEsh2002',
              'dataQualityBloodPressureEsh2010',
              'dataQualityBloodPressureAami',
              'dataQualityBloodPressureBhsAA',
              'dataQualityBloodPressureBhsAB',
              'dataQualityBloodPressureBhsBA',
              'dataQualityBloodPressureBhsBB',
              'dataQualityBloodGlucoseIso151972003',
              'dataQualityBloodGlucoseIso151972013',
            ]),
          )
          .meta({
            description:
              'DO NOT POPULATE THIS FIELD. It is never populated in responses from the platform, and is ignored in queries. It will be removed in a future version entirely.',
          })
          .exactOptional(),
        dataStreamId: z
          .string()
          .meta({
            description:
              "A unique identifier for the data stream produced by this data source. The identifier includes: - The physical device's manufacturer, model, and serial number (UID). - The application's package name or name. Package name is used when the data source was created by an Android application. The developer project number is used when the data source was created by a REST client. - The data source's type. - The data source's stream name. Note that not all attributes of the data source are used as part of the stream identifier. In particular, the version of the hardware/the application isn't used. This allows us to preserve the same stream through version updates. This also means that two DataSource objects may represent the same data stream even if they're not equal. The exact format of the data stream ID created by an Android application is: type:dataType.name:application.packageName:device.manufacturer:device.model:device.uid:dataStreamName The exact format of the data stream ID created by a REST client is: type:dataType.name:developer project number:device.manufacturer:device.model:device.uid:dataStreamName When any of the optional fields that make up the data stream ID are absent, they will be omitted from the data stream ID. The minimum viable data stream ID would be: type:dataType.name:developer project number Finally, the developer project number and device UID are obfuscated when read by any REST or Android client that did not create the data source. Only the data source creator will see the developer project number in clear and normal form. This means a client will see a different set of data_stream_ids than another client with different credentials.",
          })
          .exactOptional(),
        dataStreamName: z
          .string()
          .meta({
            description:
              'The stream name uniquely identifies this particular data source among other data sources of the same type from the same underlying producer. Setting the stream name is optional, but should be done whenever an application exposes two streams for the same data type, or when a device has two equivalent sensors.',
          })
          .exactOptional(),
        dataType: DataTypeSchema.meta({
          description:
            'The data type defines the schema for a stream of data being collected by, inserted into, or queried from the Fitness API.',
        }).exactOptional(),
        device: DeviceSchema.meta({
          description:
            'Representation of an integrated device (such as a phone or a wearable) that can hold sensors.',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'An end-user visible name for this data source.' })
          .exactOptional(),
        type: z
          .enum(['raw', 'derived'])
          .meta({
            description:
              'A constant describing the type of this data source. Indicates whether this data source produces raw or derived data.',
          })
          .exactOptional(),
      }),
    )
    .output(DataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserIdDataSourcesDataSourceId: t.procedure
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
        userId: z.string(),
        dataSourceId: z.string(),
      }),
    )
    .output(DataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdDataSourcesDataSourceIdDataPointChanges: t.procedure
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
        userId: z.string(),
        dataSourceId: z.string(),
        limit: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDataPointChangesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdDataSourcesDataSourceIdDatasetsDatasetId: t.procedure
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
        userId: z.string(),
        dataSourceId: z.string(),
        datasetId: z.string(),
        limit: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserIdDataSourcesDataSourceIdDatasetsDatasetId: t.procedure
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
        userId: z.string(),
        dataSourceId: z.string(),
        datasetId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserIdDataSourcesDataSourceIdDatasetsDatasetId: t.procedure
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
        userId: z.string(),
        dataSourceId: z.string(),
        datasetId: z.string(),
        maxEndTimeNs: z
          .string()
          .meta({
            description:
              'The largest end time of all data points in this possibly partial representation of the dataset. Time is in nanoseconds from epoch. This should also match the second part of the dataset identifier.',
          })
          .exactOptional(),
        minStartTimeNs: z
          .string()
          .meta({
            description:
              'The smallest start time of all data points in this possibly partial representation of the dataset. Time is in nanoseconds from epoch. This should also match the first part of the dataset identifier.',
          })
          .exactOptional(),
        nextPageToken: z
          .string()
          .meta({
            description:
              'This token will be set when a dataset is received in response to a GET request and the dataset is too large to be included in a single response. Provide this value in a subsequent GET request to return the next page of data points within this dataset.',
          })
          .exactOptional(),
        point: z
          .array(DataPointSchema)
          .meta({
            description:
              'A partial list of data points contained in the dataset, ordered by endTimeNanos. This list is considered complete when retrieving a small dataset and partial when patching a dataset or retrieving a dataset that is too large to include in a single response.',
          })
          .exactOptional(),
      }),
    )
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdDatasetAggregate: t.procedure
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
        userId: z.string(),
        aggregateBy: z
          .array(AggregateBySchema)
          .meta({
            description:
              'The specification of data to be aggregated. At least one aggregateBy spec must be provided. All data that is specified will be aggregated using the same bucketing criteria. There will be one dataset in the response for every aggregateBy spec.',
          })
          .exactOptional(),
        bucketByActivitySegment: BucketByActivitySchema.meta({
          description:
            'Specifies that data be aggregated each activity segment recorded for a user. Similar to bucketByActivitySegment, but bucketing is done for each activity segment rather than all segments of the same type. Mutually exclusive of other bucketing specifications.',
        }).exactOptional(),
        bucketByActivityType: BucketByActivitySchema.meta({
          description:
            'Specifies that data be aggregated by the type of activity being performed when the data was recorded. All data that was recorded during a certain activity type (.for the given time range) will be aggregated into the same bucket. Data that was recorded while the user was not active will not be included in the response. Mutually exclusive of other bucketing specifications.',
        }).exactOptional(),
        bucketBySession: BucketBySessionSchema.meta({
          description:
            'Specifies that data be aggregated by user sessions. Data that does not fall within the time range of a session will not be included in the response. Mutually exclusive of other bucketing specifications.',
        }).exactOptional(),
        bucketByTime: BucketByTimeSchema.meta({
          description:
            'Specifies that data be aggregated by a single time interval. Mutually exclusive of other bucketing specifications.',
        }).exactOptional(),
        endTimeMillis: z
          .string()
          .meta({
            description:
              'The end of a window of time. Data that intersects with this time window will be aggregated. The time is in milliseconds since epoch, inclusive. The maximum allowed difference between start_time_millis // and end_time_millis is 7776000000 (roughly 90 days).',
          })
          .exactOptional(),
        filteredDataQualityStandard: z
          .array(
            z.enum([
              'dataQualityUnknown',
              'dataQualityBloodPressureEsh2002',
              'dataQualityBloodPressureEsh2010',
              'dataQualityBloodPressureAami',
              'dataQualityBloodPressureBhsAA',
              'dataQualityBloodPressureBhsAB',
              'dataQualityBloodPressureBhsBA',
              'dataQualityBloodPressureBhsBB',
              'dataQualityBloodGlucoseIso151972003',
              'dataQualityBloodGlucoseIso151972013',
            ]),
          )
          .meta({ description: 'DO NOT POPULATE THIS FIELD. It is ignored.' })
          .exactOptional(),
        startTimeMillis: z
          .string()
          .meta({
            description:
              'The start of a window of time. Data that intersects with this time window will be aggregated. The time is in milliseconds since epoch, inclusive.',
          })
          .exactOptional(),
      }),
    )
    .output(AggregateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdSessions: t.procedure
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
        userId: z.string(),
        activityType: z.array(z.int()).exactOptional(),
        endTime: z.string().exactOptional(),
        includeDeleted: z.boolean().exactOptional(),
        pageToken: z.string().exactOptional(),
        startTime: z.string().exactOptional(),
      }),
    )
    .output(ListSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserIdSessionsSessionId: t.procedure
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
        userId: z.string(),
        sessionId: z.string(),
        activeTimeMillis: z
          .string()
          .meta({
            description:
              'Session active time. While start_time_millis and end_time_millis define the full session time, the active time can be shorter and specified by active_time_millis. If the inactive time during the session is known, it should also be inserted via a com.google.activity.segment data point with a STILL activity value',
          })
          .exactOptional(),
        activityType: z
          .int32()
          .meta({ description: 'The type of activity this session represents.' })
          .exactOptional(),
        application: ApplicationSchema.meta({
          description: 'The application that created the session.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description for this session.' })
          .exactOptional(),
        endTimeMillis: z
          .string()
          .meta({ description: 'An end time, in milliseconds since epoch, inclusive.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'A client-generated identifier that is unique across all sessions owned by this particular user.',
          })
          .exactOptional(),
        modifiedTimeMillis: z
          .string()
          .meta({ description: 'A timestamp that indicates when the session was last modified.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A human readable name of the session.' })
          .exactOptional(),
        startTimeMillis: z
          .string()
          .meta({ description: 'A start time, in milliseconds since epoch, inclusive.' })
          .exactOptional(),
      }),
    )
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserIdSessionsSessionId: t.procedure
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
        userId: z.string(),
        sessionId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
