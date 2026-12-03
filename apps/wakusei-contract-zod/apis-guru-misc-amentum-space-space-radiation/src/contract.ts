import { oc } from '@orpc/contract'
import * as z from 'zod'
import { FluxAtEnergySchema, FluxSchema } from './components'

export const contract = {
  getGcrFluxDlr: oc
    .route({
      method: 'GET',
      path: '/gcr/flux_dlr',
      tags: ['gcr'],
      summary: 'Calculate particle flux \n',
      description: 'for the given energy, atomic number, and date.\n',
      successDescription: 'Successful flux calculation',
    })
    .input(
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2017] }),
        month: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        day: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        z: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [6] }),
        energy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100] }),
      }),
    )
    .output(FluxAtEnergySchema),
  getTrappedFluxMean: oc
    .route({
      method: 'GET',
      path: '/trapped/flux_mean',
      tags: ['trapped'],
      summary: 'Calculate mean particle flux\n',
      description: 'at given coordinates and date-time.\n',
      successDescription: 'Successful flux calculation',
    })
    .input(
      z.object({
        model: z.enum(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']).meta({ examples: ['AE9'] }),
        coord_sys: z.enum(['GDZ', 'GEO', 'GEI']).meta({ examples: ['GEI'] }),
        coord_units: z.enum(['KM', 'RE']).meta({ examples: ['KM'] }),
        coord1: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3216.6] }),
        coord2: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [35426] }),
        coord3: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [603.4] }),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2017] }),
        month: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        day: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        hour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: ['0'] }),
        minute: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: ['0'] }),
        second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: ['0'] }),
      }),
    )
    .output(FluxSchema),
  getTrappedFluxPercentile: oc
    .route({
      method: 'GET',
      path: '/trapped/flux_percentile',
      tags: ['trapped'],
      summary: 'Calculate percentile particle flux\n',
      description: 'at given coordinates and date-time.\n',
      successDescription: 'Successful flux calculation',
    })
    .input(
      z.object({
        model: z.enum(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']).meta({ examples: ['AE9'] }),
        coord_sys: z.enum(['GDZ', 'GEO', 'GEI']).meta({ examples: ['GEI'] }),
        coord_units: z.enum(['KM', 'RE']).meta({ examples: ['KM'] }),
        coord1: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3216.6] }),
        coord2: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [35426] }),
        coord3: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [603.4] }),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2017] }),
        month: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        day: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        hour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: ['0'] }),
        minute: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: ['0'] }),
        second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: ['0'] }),
        percentile: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [50] }),
      }),
    )
    .output(FluxSchema),
}
