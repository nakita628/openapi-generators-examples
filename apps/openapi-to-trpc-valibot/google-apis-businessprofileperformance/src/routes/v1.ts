import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FetchMultiDailyMetricsTimeSeriesResponseSchema,
  GetDailyMetricsTimeSeriesResponseSchema,
  ListSearchKeywordImpressionsMonthlyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1LocationFetchMultiDailyMetricsTimeSeries: t.procedure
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
        location: v.string(),
        dailyMetrics: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        'dailyRange.endDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'dailyRange.endDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'dailyRange.endDate.year': v.optional(v.pipe(v.number(), v.integer())),
        'dailyRange.startDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'dailyRange.startDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'dailyRange.startDate.year': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(FetchMultiDailyMetricsTimeSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameGetDailyMetricsTimeSeries: t.procedure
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
        dailyMetric: v.optional(
          v.picklist([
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
        ),
        'dailyRange.endDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'dailyRange.endDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'dailyRange.endDate.year': v.optional(v.pipe(v.number(), v.integer())),
        'dailyRange.startDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'dailyRange.startDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'dailyRange.startDate.year': v.optional(v.pipe(v.number(), v.integer())),
        'dailySubEntityType.dayOfWeek': v.optional(
          v.picklist([
            'DAY_OF_WEEK_UNSPECIFIED',
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY',
            'SUNDAY',
          ]),
        ),
        'dailySubEntityType.timeOfDay.hours': v.optional(v.pipe(v.number(), v.integer())),
        'dailySubEntityType.timeOfDay.minutes': v.optional(v.pipe(v.number(), v.integer())),
        'dailySubEntityType.timeOfDay.nanos': v.optional(v.pipe(v.number(), v.integer())),
        'dailySubEntityType.timeOfDay.seconds': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GetDailyMetricsTimeSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSearchkeywordsImpressionsMonthly: t.procedure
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
        'monthlyRange.endMonth.day': v.optional(v.pipe(v.number(), v.integer())),
        'monthlyRange.endMonth.month': v.optional(v.pipe(v.number(), v.integer())),
        'monthlyRange.endMonth.year': v.optional(v.pipe(v.number(), v.integer())),
        'monthlyRange.startMonth.day': v.optional(v.pipe(v.number(), v.integer())),
        'monthlyRange.startMonth.month': v.optional(v.pipe(v.number(), v.integer())),
        'monthlyRange.startMonth.year': v.optional(v.pipe(v.number(), v.integer())),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListSearchKeywordImpressionsMonthlyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
