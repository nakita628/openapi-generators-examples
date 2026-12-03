import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FetchMultiDailyMetricsTimeSeriesResponseSchema,
  GetDailyMetricsTimeSeriesResponseSchema,
  ListSearchKeywordImpressionsMonthlyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1LocationFetchMultiDailyMetricsTimeSeries: t.procedure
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
        location: z.string(),
        dailyMetrics: z
          .array(
            z.enum([
              'DAILY_METRIC_UNKNOWN',
              'BUSINESS_IMPRESSIONS_DESKTOP_MAPS',
              'BUSINESS_IMPRESSIONS_DESKTOP_SEARCH',
              'BUSINESS_IMPRESSIONS_MOBILE_MAPS',
              'BUSINESS_IMPRESSIONS_MOBILE_SEARCH',
              'BUSINESS_CONVERSATIONS',
              'BUSINESS_DIRECTION_REQUESTS',
              'CALL_CLICKS',
              'WEBSITE_CLICKS',
              'BUSINESS_BOOKINGS',
              'BUSINESS_FOOD_ORDERS',
              'BUSINESS_FOOD_MENU_CLICKS',
            ]),
          )
          .exactOptional(),
        'dailyRange.endDate.day': z.int().exactOptional(),
        'dailyRange.endDate.month': z.int().exactOptional(),
        'dailyRange.endDate.year': z.int().exactOptional(),
        'dailyRange.startDate.day': z.int().exactOptional(),
        'dailyRange.startDate.month': z.int().exactOptional(),
        'dailyRange.startDate.year': z.int().exactOptional(),
      }),
    )
    .output(FetchMultiDailyMetricsTimeSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameGetDailyMetricsTimeSeries: t.procedure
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
        dailyMetric: z
          .enum([
            'DAILY_METRIC_UNKNOWN',
            'BUSINESS_IMPRESSIONS_DESKTOP_MAPS',
            'BUSINESS_IMPRESSIONS_DESKTOP_SEARCH',
            'BUSINESS_IMPRESSIONS_MOBILE_MAPS',
            'BUSINESS_IMPRESSIONS_MOBILE_SEARCH',
            'BUSINESS_CONVERSATIONS',
            'BUSINESS_DIRECTION_REQUESTS',
            'CALL_CLICKS',
            'WEBSITE_CLICKS',
            'BUSINESS_BOOKINGS',
            'BUSINESS_FOOD_ORDERS',
            'BUSINESS_FOOD_MENU_CLICKS',
          ])
          .exactOptional(),
        'dailyRange.endDate.day': z.int().exactOptional(),
        'dailyRange.endDate.month': z.int().exactOptional(),
        'dailyRange.endDate.year': z.int().exactOptional(),
        'dailyRange.startDate.day': z.int().exactOptional(),
        'dailyRange.startDate.month': z.int().exactOptional(),
        'dailyRange.startDate.year': z.int().exactOptional(),
        'dailySubEntityType.dayOfWeek': z
          .enum([
            'DAY_OF_WEEK_UNSPECIFIED',
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY',
            'SUNDAY',
          ])
          .exactOptional(),
        'dailySubEntityType.timeOfDay.hours': z.int().exactOptional(),
        'dailySubEntityType.timeOfDay.minutes': z.int().exactOptional(),
        'dailySubEntityType.timeOfDay.nanos': z.int().exactOptional(),
        'dailySubEntityType.timeOfDay.seconds': z.int().exactOptional(),
      }),
    )
    .output(GetDailyMetricsTimeSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSearchkeywordsImpressionsMonthly: t.procedure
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
        'monthlyRange.endMonth.day': z.int().exactOptional(),
        'monthlyRange.endMonth.month': z.int().exactOptional(),
        'monthlyRange.endMonth.year': z.int().exactOptional(),
        'monthlyRange.startMonth.day': z.int().exactOptional(),
        'monthlyRange.startMonth.month': z.int().exactOptional(),
        'monthlyRange.startMonth.year': z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListSearchKeywordImpressionsMonthlyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
