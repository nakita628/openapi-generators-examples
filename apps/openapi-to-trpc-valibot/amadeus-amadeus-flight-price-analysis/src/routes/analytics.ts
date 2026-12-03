import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ItineraryPriceMetricSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsItineraryPriceMetrics: t.procedure
    .input(
      v.object({
        originIataCode: v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)),
        destinationIataCode: v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)),
        departureDate: v.string(),
        currencyCode: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)),
          'EUR',
        ),
        oneWay: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(ItineraryPriceMetricSchema),
          meta: v.pipe(
            v.partial(
              v.object({
                href: v.pipe(v.pipe(v.string(), v.url()), v.description('URL value')),
                methods: v.pipe(
                  v.array(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'])),
                  v.description('HTTP methods supported by the sibling URI'),
                ),
              }),
            ),
            v.description('Links related to the returned objects(s)'),
          ),
          warnings: v.array(WarningSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
