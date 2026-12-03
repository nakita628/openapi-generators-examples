import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        forecastTypeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(ForecastTypeSettingPublicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
