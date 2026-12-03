import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(AnomalySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
