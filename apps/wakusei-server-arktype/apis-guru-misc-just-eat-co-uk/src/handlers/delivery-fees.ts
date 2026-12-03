import { os } from '@orpc/server'
import { type } from 'arktype'
import { RestaurantDeliveryFeesSchema } from '../components'

export const getDeliveryFeesTenant = os
  .route({
    method: 'GET',
    path: '/delivery-fees/{tenant}',
    tags: ['DeliveryFee', 'publicly-accessible'],
    summary: 'Get restaurant delivery fees',
    description:
      'Retrieve delivery fees for many restaurants. Returns fees and minimum order values required for delivery orders.',
    successDescription: 'Success',
  })
  .input(
    type({
      tenant: type('string'),
      restaurantIds: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 200')),
        ),
      ),
      deliveryTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'zone?': type('string'),
      'latlong?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
      ),
    }),
  )
  .output(
    type(
      type({
        'restaurants?': type(RestaurantDeliveryFeesSchema)
          .array()
          .describe('Collection of restaurants for which delivery fees were found.'),
      }),
    ).or('null'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
