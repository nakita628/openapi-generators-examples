import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cari7Router = t.router({
  getCari7AmbientDose: t.procedure
    .input(
      v.object({
        altitude: v.pipe(v.number(), v.metadata({ examples: [11] })),
        latitude: v.pipe(v.number(), v.metadata({ examples: [30] })),
        longitude: v.pipe(v.number(), v.metadata({ examples: [30] })),
        year: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2019] })),
        month: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        day: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        utc: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
        particle: v.pipe(
          v.picklist([
            'total',
            'neutron',
            'photon',
            'e-',
            'e+',
            'mu-',
            'mu+',
            'proton',
            'pi-',
            'pi+',
            'deuteron',
            'triton',
            'helion',
            'alpha',
            'Li',
            'Be',
            'B',
            'C',
            'N',
            'O',
            'F',
            'Ne',
            'Na',
            'Mg',
            'Al',
            'Si',
            'P',
            'S',
            'Cl',
            'Ar',
            'K',
            'Ca',
            'Sc',
            'Ti',
            'V',
            'Cr',
            'Mn',
            'Fe',
          ]),
          v.metadata({ examples: ['total'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({ 'dose rate': v.partial(v.object({ units: v.string(), value: v.number() })) }),
        ),
        v.metadata({ examples: [{ 'dose rate': { units: 'uSv/hr', value: 2.322303291477743 } }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCari7EffectiveDose: t.procedure
    .input(
      v.object({
        altitude: v.pipe(v.number(), v.metadata({ examples: [11] })),
        latitude: v.pipe(v.number(), v.metadata({ examples: [30] })),
        longitude: v.pipe(v.number(), v.metadata({ examples: [30] })),
        year: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2019] })),
        month: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        day: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        utc: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
        particle: v.pipe(
          v.picklist([
            'total',
            'neutron',
            'photon',
            'e-',
            'e+',
            'mu-',
            'mu+',
            'proton',
            'pi-',
            'pi+',
            'deuteron',
            'triton',
            'helion',
            'alpha',
            'Li',
            'Be',
            'B',
            'C',
            'N',
            'O',
            'F',
            'Ne',
            'Na',
            'Mg',
            'Al',
            'Si',
            'P',
            'S',
            'Cl',
            'Ar',
            'K',
            'Ca',
            'Sc',
            'Ti',
            'V',
            'Cr',
            'Mn',
            'Fe',
          ]),
          v.metadata({ examples: ['total'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({ 'dose rate': v.partial(v.object({ units: v.string(), value: v.number() })) }),
        ),
        v.metadata({ examples: [{ 'dose rate': { units: 'uSv/hr', value: 2.1532952875056712 } }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
