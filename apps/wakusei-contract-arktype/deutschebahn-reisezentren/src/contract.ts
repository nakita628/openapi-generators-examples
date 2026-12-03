import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { TravelCenterListSchema, TravelCenterSchema } from './components'

export const contract = {
  getReisezentren: oc
    .route({
      method: 'GET',
      path: '/reisezentren',
      summary: 'Get all station infos',
      description: 'Get all station infos',
      successDescription: 'List has been created',
    })
    .input(type({ 'name?': type('string') }))
    .output(TravelCenterListSchema),
  getReisezentrenLocLatLon: oc
    .route({
      method: 'GET',
      path: '/reisezentren/loc/{lat}/{lon}',
      summary: 'Get information about a station near a location',
      description: 'Get information about a station near a location',
      successDescription: 'A station was found',
    })
    .input(
      type({
        lat: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        lon: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    )
    .output(TravelCenterSchema),
  getReisezentrenLocLatLonDist: oc
    .route({
      method: 'GET',
      path: '/reisezentren/loc/{lat}/{lon}/{dist}',
      summary: 'Get stations in a given radius',
      description: 'Get stations in a given radius',
      successDescription: 'A station was found',
    })
    .input(
      type({
        lat: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        lon: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        dist: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    )
    .output(TravelCenterSchema),
  getReisezentrenId: oc
    .route({
      method: 'GET',
      path: '/reisezentren/{id}',
      summary: 'Get information about a specific station',
      description: 'Get information about a specific station',
      successDescription: 'The travel center was found',
    })
    .input(type({ id: type('string') })),
}
