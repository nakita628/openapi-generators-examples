import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      tenant: z.string(),
      restaurantIds: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(200),
        ),
      ),
      deliveryTime: z.iso.datetime({ offset: true }),
      zone: z.string().exactOptional(),
      latlong: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
              )
              .length(2),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        restaurants: z
          .array(RestaurantDeliveryFeesSchema)
          .meta({ description: 'Collection of restaurants for which delivery fees were found.' })
          .exactOptional(),
      })
      .nullable(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
