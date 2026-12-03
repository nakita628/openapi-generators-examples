import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const nrlmsise00Router = t.router({
  getNrlmsise00: t.procedure
    .input(
      v.object({
        year: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2020] })),
        month: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
        day: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [23] })),
        altitude: v.pipe(v.number(), v.metadata({ examples: [300] })),
        geodetic_latitude: v.pipe(v.number(), v.metadata({ examples: [42] })),
        geodetic_longitude: v.pipe(v.number(), v.metadata({ examples: [42] })),
        utc: v.pipe(v.number(), v.metadata({ examples: [2] })),
        f107a: v.optional(v.pipe(v.number(), v.metadata({ examples: [120] }))),
        f107: v.optional(v.pipe(v.number(), v.metadata({ examples: [120] }))),
        ap: v.optional(v.pipe(v.number(), v.metadata({ examples: [30] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          Ar_density: v.partial(v.object({ units: v.string(), value: v.number() })),
          H_density: v.partial(v.object({ units: v.string(), value: v.number() })),
          He_density: v.partial(v.object({ units: v.string(), value: v.number() })),
          N2_density: v.partial(v.object({ units: v.string(), value: v.number() })),
          N_density: v.partial(v.object({ units: v.string(), value: v.number() })),
          O2_density: v.partial(v.object({ units: v.string(), value: v.number() })),
          O_density: v.partial(v.object({ units: v.string(), value: v.number() })),
          anomalous_O_density: v.partial(v.object({ units: v.string(), value: v.number() })),
          ap: v.partial(v.object({ value: v.number() })),
          at_alt_temp: v.partial(v.object({ units: v.string(), value: v.number() })),
          exospheric_temp: v.partial(v.object({ units: v.string(), value: v.number() })),
          f107: v.partial(v.object({ units: v.string(), value: v.number() })),
          f107a: v.partial(v.object({ units: v.string(), value: v.number() })),
          total_mass_density: v.partial(v.object({ units: v.string(), value: v.number() })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
