import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getCity: oc
    .route({
      method: 'GET',
      path: '/city',
      description: 'Get City name by using latitude and longitude',
      successDescription: 'Get response from longitude latitude lookup',
    })
    .input(
      type({
        key: type('string'),
        lng: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        lat: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': type("'json' | 'xml'"),
      }),
    ),
}
