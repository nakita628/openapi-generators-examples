import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ItineraryPriceMetricSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsItineraryPriceMetrics: t.procedure
    .input(
      z.object({
        originIataCode: z
          .string()
          .regex(/[a-zA-Z]{3}/)
          .length(3),
        destinationIataCode: z
          .string()
          .regex(/[a-zA-Z]{3}/)
          .length(3),
        departureDate: z.string(),
        currencyCode: z
          .string()
          .regex(/[a-zA-Z]{3}/)
          .length(3)
          .default('EUR')
          .exactOptional(),
        oneWay: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ItineraryPriceMetricSchema).exactOptional(),
        meta: z
          .object({
            href: z.url().meta({ description: 'URL value' }).exactOptional(),
            methods: z
              .array(z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']))
              .meta({ description: 'HTTP methods supported by the sibling URI' })
              .exactOptional(),
          })
          .meta({ description: 'Links related to the returned objects(s)' })
          .exactOptional(),
        warnings: z.array(WarningSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
