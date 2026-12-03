import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      tenant: v.string(),
      restaurantIds: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(200),
      ),
      deliveryTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      zone: v.optional(v.string()),
      latlong: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
          v.length(2),
        ),
      ),
    }),
  )
  .output(
    v.nullable(
      v.partial(
        v.object({
          restaurants: v.pipe(
            v.array(RestaurantDeliveryFeesSchema),
            v.description('Collection of restaurants for which delivery fees were found.'),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
