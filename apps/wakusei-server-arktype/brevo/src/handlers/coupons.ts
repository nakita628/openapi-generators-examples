import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCoupons = os
  .route({
    method: 'POST',
    path: '/coupons',
    tags: ['Coupons'],
    summary: 'Create coupons for a coupon collection',
    description:
      'Add coupons to an existing coupon collection. The `coupons` array must contain between 1 and 10,000 unique coupon code strings, all associated with the specified `collectionId`. Coupon creation is processed asynchronously and a `204` status is returned immediately upon acceptance. Returns a `404` error if the specified coupon collection does not exist.',
    successStatus: 204,
    successDescription: 'Coupons creation in progress',
  })
  .input(
    type({
      collectionId: type('string.uuid.v4').describe(
        'The id of the coupon collection for which the coupons will be created',
      ),
      coupons: type(type(type('string').describe('Name of the coupon')).array())
        .and(type('1 <= unknown[] <= 10000'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
