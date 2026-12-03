import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cari7Router = t.router({
  getCari7AmbientDose: t.procedure
    .input(
      z.object({
        altitude: z.number().meta({ examples: [11] }),
        latitude: z.number().meta({ examples: [30] }),
        longitude: z.number().meta({ examples: [30] }),
        year: z.int().meta({ examples: [2019] }),
        month: z.int().meta({ examples: [12] }),
        day: z.int().meta({ examples: [1] }),
        utc: z.int().meta({ examples: [3] }),
        particle: z
          .enum([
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
          ])
          .meta({ examples: ['total'] }),
      }),
    )
    .output(
      z
        .object({
          'dose rate': z
            .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
            .exactOptional(),
        })
        .meta({ examples: [{ 'dose rate': { units: 'uSv/hr', value: 2.322303291477743 } }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCari7EffectiveDose: t.procedure
    .input(
      z.object({
        altitude: z.number().meta({ examples: [11] }),
        latitude: z.number().meta({ examples: [30] }),
        longitude: z.number().meta({ examples: [30] }),
        year: z.int().meta({ examples: [2019] }),
        month: z.int().meta({ examples: [12] }),
        day: z.int().meta({ examples: [1] }),
        utc: z.int().meta({ examples: [3] }),
        particle: z
          .enum([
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
          ])
          .meta({ examples: ['total'] }),
      }),
    )
    .output(
      z
        .object({
          'dose rate': z
            .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
            .exactOptional(),
        })
        .meta({ examples: [{ 'dose rate': { units: 'uSv/hr', value: 2.1532952875056712 } }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
