import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
} from '../components'

const t = initTRPC.create()

export const aggregatedRouter = t.router({
  getAggregated: t.procedure
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        hourly: v.optional(v.boolean()),
        onlyFavorites: v.optional(v.string()),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedList: t.procedure
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        groupBy: v.optional(v.picklist(['week', 'month'])),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedSummaryConversions: t.procedure
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.picklist(['deleted', 'active'])),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        textSearch: v.optional(v.string()),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedSummaryDatapoints: t.procedure
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        type: v.picklist(['tp', 'tl']),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tag: v.optional(v.string()),
        favourite: v.optional(v.boolean()),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        groupId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        textSearch: v.optional(v.string()),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedSummaryGroups: t.procedure
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.picklist(['deleted', 'active'])),
        tag: v.optional(v.string()),
        favourite: v.optional(v.boolean()),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        textSearch: v.optional(v.string()),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
