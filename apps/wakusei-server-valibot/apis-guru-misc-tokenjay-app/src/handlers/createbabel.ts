import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCreatebabelAddress = os
  .route({
    method: 'GET',
    path: '/createbabel/{address}',
    tags: ['babel-fee-new-offer-controller'],
  })
  .input(
    v.object({
      address: v.string(),
      tokenId: v.string(),
      ergAmount: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tokenAmount: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
