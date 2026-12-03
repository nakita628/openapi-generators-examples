import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GooglePlayDeveloperReportingV1beta1ListAnomaliesResponseSchema,
  GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetResponseSchema,
  GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponseSchema,
  GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponseSchema,
  GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSetSchema,
  GooglePlayDeveloperReportingV1beta1TimelineSpecSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSetSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameQuery: t.procedure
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
          dimensions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Dimensions to slice the data by. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi.",
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filters to apply to data. The filtering expression follows [AIP-160](https://google.aip.dev/160) standard and supports filtering by equality of all breakdown dimensions.',
            }),
          ),
          metrics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Metrics to aggregate. **Supported metrics:** * `stuckBgWakelockRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had a wakelock held in the background for longer than 1 hour. * `stuckBgWakelockRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `stuckBgWakelockRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `stuckBgWakelockRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `stuckBgWakelockRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `stuckBgWakelockRate` metric. A user is counted in this metric if they app was doing any work on the device, i.e., not just active foreground usage but also background work. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value.',
            }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Maximum size of the returned data. If unspecified, at most 1000 rows will be returned. The maximum value is 100000; values above 100000 will be coerced to 100000.',
            }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A page token, received from a previous call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to the request must match the call that provided the page token.',
            }),
          ),
          timelineSpec: Schema.optionalKey(
            GooglePlayDeveloperReportingV1beta1TimelineSpecSchema.annotate({
              description:
                'Specification of the timeline aggregation parameters. **Supported aggregation periods:** * DAILY: metrics are aggregated in calendar date intervals. Due to historical constraints, the only supported timezone is `America/Los_Angeles`.',
            }),
          ),
          userCohort: Schema.optionalKey(
            Schema.Literals([
              'USER_COHORT_UNSPECIFIED',
              'OS_PUBLIC',
              'OS_BETA',
              'APP_TESTERS',
            ]).annotate({
              description:
                'User view to select. The output data will correspond to the selected view. **Supported values:** * `OS_PUBLIC` To select data from all publicly released Android versions. This is the default. Supports all the above dimensions. * `APP_TESTERS` To select data from users who have opted in to be testers. Supports all the above dimensions. * `OS_BETA` To select data from beta android versions only, excluding data from released android versions. Only the following dimensions are supported: * `versionCode` (int64): version of the app that was running on the user\'s device. * `osBuild` (string): OS build of the user\'s device, e.g., "T1B2.220916.004".',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentAnomalies: t.procedure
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
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GooglePlayDeveloperReportingV1beta1ListAnomaliesResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentErrorIssuesSearch: t.procedure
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
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          'interval.endTime.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.hours': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.minutes': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.nanos': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.seconds': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.timeZone.id': Schema.optionalKey(Schema.String),
          'interval.endTime.timeZone.version': Schema.optionalKey(Schema.String),
          'interval.endTime.utcOffset': Schema.optionalKey(Schema.String),
          'interval.endTime.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.hours': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.minutes': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.nanos': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.seconds': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.timeZone.id': Schema.optionalKey(Schema.String),
          'interval.startTime.timeZone.version': Schema.optionalKey(Schema.String),
          'interval.startTime.utcOffset': Schema.optionalKey(Schema.String),
          'interval.startTime.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentErrorReportsSearch: t.procedure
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
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          'interval.endTime.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.hours': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.minutes': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.nanos': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.seconds': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.endTime.timeZone.id': Schema.optionalKey(Schema.String),
          'interval.endTime.timeZone.version': Schema.optionalKey(Schema.String),
          'interval.endTime.utcOffset': Schema.optionalKey(Schema.String),
          'interval.endTime.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.hours': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.minutes': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.nanos': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.seconds': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'interval.startTime.timeZone.id': Schema.optionalKey(Schema.String),
          'interval.startTime.timeZone.version': Schema.optionalKey(Schema.String),
          'interval.startTime.utcOffset': Schema.optionalKey(Schema.String),
          'interval.startTime.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
