import { os } from '@orpc/server'
import { type } from 'arktype'
import { GeocodingResponseSchema } from '../components'

export const getGeocode = os
  .route({
    method: 'GET',
    path: '/geocode',
    tags: ['Geocoding API'],
    summary: 'Geocoding Endpoint',
    description:
      '\n### Introduction\n\n![Geocoding Example](./img/geocoding-example.png)\n\n_Geocoding_ describes the process of transforming an textual address representation to a coordinate (`latitude,longitude`).\nFor example the conversion from `Berlin` to `52.5170365,13.3888599`.\n\n_Reverse geocoding_ converts a coordinate to a textual address representation or place name. Find out more about Geocoding itself on [Wikipedia](http://en.wikipedia.org/wiki/Geocoding).\n',
    successDescription: 'An array found locations',
  })
  .input(
    type({
      'q?': type('string'),
      'locale?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'point?': type('string'),
      'provider?': type('string'),
    }),
  )
  .output(GeocodingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
