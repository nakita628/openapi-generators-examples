import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getweatherRouter = t.router({
  getGetweather: t.procedure
    .input(z.object({ license: z.string(), city: z.string(), state: z.string() }))
    .output(
      z.object({
        City: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        RelativeHumidity: z.string().exactOptional(),
        State: z.string().exactOptional(),
        TempC: z.string().exactOptional(),
        TempF: z.string().exactOptional(),
        VisibilityMiles: z.string().exactOptional(),
        Weather: z.string().exactOptional(),
        WindDir: z.string().exactOptional(),
        WindMPH: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
