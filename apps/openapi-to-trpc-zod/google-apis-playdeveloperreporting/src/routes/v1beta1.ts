import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameQuery: t.procedure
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
        dimensions: z
          .array(z.string())
          .meta({
            description:
              "Dimensions to slice the data by. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi.",
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'Filters to apply to data. The filtering expression follows [AIP-160](https://google.aip.dev/160) standard and supports filtering by equality of all breakdown dimensions.',
          })
          .exactOptional(),
        metrics: z
          .array(z.string())
          .meta({
            description:
              'Metrics to aggregate. **Supported metrics:** * `stuckBgWakelockRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had a wakelock held in the background for longer than 1 hour. * `stuckBgWakelockRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `stuckBgWakelockRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `stuckBgWakelockRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `stuckBgWakelockRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `stuckBgWakelockRate` metric. A user is counted in this metric if they app was doing any work on the device, i.e., not just active foreground usage but also background work. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value.',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Maximum size of the returned data. If unspecified, at most 1000 rows will be returned. The maximum value is 100000; values above 100000 will be coerced to 100000.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'A page token, received from a previous call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to the request must match the call that provided the page token.',
          })
          .exactOptional(),
        timelineSpec: GooglePlayDeveloperReportingV1beta1TimelineSpecSchema.meta({
          description:
            'Specification of the timeline aggregation parameters. **Supported aggregation periods:** * DAILY: metrics are aggregated in calendar date intervals. Due to historical constraints, the only supported timezone is `America/Los_Angeles`.',
        }).exactOptional(),
        userCohort: z
          .enum(['USER_COHORT_UNSPECIFIED', 'OS_PUBLIC', 'OS_BETA', 'APP_TESTERS'])
          .meta({
            description:
              'User view to select. The output data will correspond to the selected view. **Supported values:** * `OS_PUBLIC` To select data from all publicly released Android versions. This is the default. Supports all the above dimensions. * `APP_TESTERS` To select data from users who have opted in to be testers. Supports all the above dimensions. * `OS_BETA` To select data from beta android versions only, excluding data from released android versions. Only the following dimensions are supported: * `versionCode` (int64): version of the app that was running on the user\'s device. * `osBuild` (string): OS build of the user\'s device, e.g., "T1B2.220916.004".',
          })
          .exactOptional(),
      }),
    )
    .output(
      GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetResponseSchema,
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentAnomalies: t.procedure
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
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GooglePlayDeveloperReportingV1beta1ListAnomaliesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentErrorIssuesSearch: t.procedure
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
        filter: z.string().exactOptional(),
        'interval.endTime.day': z.int().exactOptional(),
        'interval.endTime.hours': z.int().exactOptional(),
        'interval.endTime.minutes': z.int().exactOptional(),
        'interval.endTime.month': z.int().exactOptional(),
        'interval.endTime.nanos': z.int().exactOptional(),
        'interval.endTime.seconds': z.int().exactOptional(),
        'interval.endTime.timeZone.id': z.string().exactOptional(),
        'interval.endTime.timeZone.version': z.string().exactOptional(),
        'interval.endTime.utcOffset': z.string().exactOptional(),
        'interval.endTime.year': z.int().exactOptional(),
        'interval.startTime.day': z.int().exactOptional(),
        'interval.startTime.hours': z.int().exactOptional(),
        'interval.startTime.minutes': z.int().exactOptional(),
        'interval.startTime.month': z.int().exactOptional(),
        'interval.startTime.nanos': z.int().exactOptional(),
        'interval.startTime.seconds': z.int().exactOptional(),
        'interval.startTime.timeZone.id': z.string().exactOptional(),
        'interval.startTime.timeZone.version': z.string().exactOptional(),
        'interval.startTime.utcOffset': z.string().exactOptional(),
        'interval.startTime.year': z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentErrorReportsSearch: t.procedure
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
        filter: z.string().exactOptional(),
        'interval.endTime.day': z.int().exactOptional(),
        'interval.endTime.hours': z.int().exactOptional(),
        'interval.endTime.minutes': z.int().exactOptional(),
        'interval.endTime.month': z.int().exactOptional(),
        'interval.endTime.nanos': z.int().exactOptional(),
        'interval.endTime.seconds': z.int().exactOptional(),
        'interval.endTime.timeZone.id': z.string().exactOptional(),
        'interval.endTime.timeZone.version': z.string().exactOptional(),
        'interval.endTime.utcOffset': z.string().exactOptional(),
        'interval.endTime.year': z.int().exactOptional(),
        'interval.startTime.day': z.int().exactOptional(),
        'interval.startTime.hours': z.int().exactOptional(),
        'interval.startTime.minutes': z.int().exactOptional(),
        'interval.startTime.month': z.int().exactOptional(),
        'interval.startTime.nanos': z.int().exactOptional(),
        'interval.startTime.seconds': z.int().exactOptional(),
        'interval.startTime.timeZone.id': z.string().exactOptional(),
        'interval.startTime.timeZone.version': z.string().exactOptional(),
        'interval.startTime.utcOffset': z.string().exactOptional(),
        'interval.startTime.year': z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
