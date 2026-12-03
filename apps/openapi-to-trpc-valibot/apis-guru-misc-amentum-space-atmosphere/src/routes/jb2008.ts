import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const jb2008Router = t.router({
  getJb2008: t.procedure
    .input(
      v.object({
        year: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2020] })),
        month: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
        day: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [23] })),
        altitude: v.pipe(v.number(), v.metadata({ examples: [300] })),
        geodetic_latitude: v.pipe(v.number(), v.metadata({ examples: [42] })),
        geodetic_longitude: v.pipe(v.number(), v.metadata({ examples: [42] })),
        utc: v.pipe(v.number(), v.metadata({ examples: [2] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          at_alt_temp: v.partial(v.object({ units: v.string(), value: v.number() })),
          exospheric_temp: v.partial(v.object({ units: v.string(), value: v.number() })),
          total_mass_density: v.partial(v.object({ units: v.string(), value: v.number() })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
