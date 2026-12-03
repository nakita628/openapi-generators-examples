import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FetchMultiDailyMetricsTimeSeriesResponseSchema,
  GetDailyMetricsTimeSeriesResponseSchema,
  ListSearchKeywordImpressionsMonthlyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1LocationFetchMultiDailyMetricsTimeSeries: t.procedure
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
          location: Schema.String,
          dailyMetrics: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'dailyRange.endDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailyRange.endDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailyRange.endDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailyRange.startDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailyRange.startDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailyRange.startDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FetchMultiDailyMetricsTimeSeriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameGetDailyMetricsTimeSeries: t.procedure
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
          dailyMetric: Schema.optionalKey(
            Schema.Literals([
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
          'dailyRange.endDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailyRange.endDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailyRange.endDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailyRange.startDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailyRange.startDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailyRange.startDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'dailySubEntityType.dayOfWeek': Schema.optionalKey(
            Schema.Literals([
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
          'dailySubEntityType.timeOfDay.hours': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()),
          ),
          'dailySubEntityType.timeOfDay.minutes': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()),
          ),
          'dailySubEntityType.timeOfDay.nanos': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()),
          ),
          'dailySubEntityType.timeOfDay.seconds': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDailyMetricsTimeSeriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSearchkeywordsImpressionsMonthly: t.procedure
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
          'monthlyRange.endMonth.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'monthlyRange.endMonth.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'monthlyRange.endMonth.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'monthlyRange.startMonth.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'monthlyRange.startMonth.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'monthlyRange.startMonth.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSearchKeywordImpressionsMonthlyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
