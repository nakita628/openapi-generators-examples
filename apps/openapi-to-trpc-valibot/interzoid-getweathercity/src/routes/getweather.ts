import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getweatherRouter = t.router({
  getGetweather: t.procedure
    .input(v.object({ license: v.string(), city: v.string(), state: v.string() }))
    .output(
      v.partial(
        v.object({
          City: v.string(),
          Code: v.string(),
          Credits: v.string(),
          RelativeHumidity: v.string(),
          State: v.string(),
          TempC: v.string(),
          TempF: v.string(),
          VisibilityMiles: v.string(),
          Weather: v.string(),
          WindDir: v.string(),
          WindMPH: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
