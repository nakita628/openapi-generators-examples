import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      latitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [-45] }),
      ),
      longitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [45] }),
      ),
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
    v.object({
      latitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [-45] }),
      ),
      longitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [45] }),
      ),
    }),
  )
  .output(AnomalySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
