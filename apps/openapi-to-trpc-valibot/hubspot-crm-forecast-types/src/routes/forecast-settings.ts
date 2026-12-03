import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ForecastTypeSettingPublicResponseSchema } from '../components'

const t = initTRPC.create()

export const forecastSettingsRouter = t.router({
  getForecastSettings202609ForecastTypes: t.procedure
    .output(ForecastTypeSettingPublicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForecastSettings202609ForecastTypesForecastTypeId: t.procedure
    .input(
      v.object({
        forecastTypeId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ForecastTypeSettingPublicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
