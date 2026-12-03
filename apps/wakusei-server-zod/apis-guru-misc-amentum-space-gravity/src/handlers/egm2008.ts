import { os } from '@orpc/server'
import * as z from 'zod'
import { AnomalySchema, HeightSchema } from '../components'

export const getEgm2008GeoidHeight = os
  .route({
    method: 'GET',
    path: '/egm2008/geoid_height',
    tags: ['egm2008'],
    summary: 'Calculate the geoid height\n',
    description: 'for a given latitude / longitude. \n',
    successDescription: 'Successful geoid height calculation',
  })
  .input(
    z.object({
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [-45] }),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [45] }),
    }),
  )
  .output(HeightSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEgm2008GravityAnomaly = os
  .route({
    method: 'GET',
    path: '/egm2008/gravity_anomaly',
    tags: ['egm2008'],
    summary: 'Calculate gravity anomaly values\n',
    description: 'for a given latitude / longitude.\n',
    successDescription: 'Successful anomaly calculation',
  })
  .input(
    z.object({
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [-45] }),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [45] }),
    }),
  )
  .output(AnomalySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
