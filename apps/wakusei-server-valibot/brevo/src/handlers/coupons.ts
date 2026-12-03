import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('The id of the coupon collection for which the coupons will be created'),
        v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
      ),
      coupons: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Name of the coupon'),
            v.metadata({ examples: ['Uf12AF'] }),
          ),
        ),
        v.minLength(1),
        v.maxLength(10000),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
