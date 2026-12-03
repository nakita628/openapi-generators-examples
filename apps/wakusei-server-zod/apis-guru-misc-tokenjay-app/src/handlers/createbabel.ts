import { os } from '@orpc/server'
import * as z from 'zod'

export const getCreatebabelAddress = os
  .route({
    method: 'GET',
    path: '/createbabel/{address}',
    tags: ['babel-fee-new-offer-controller'],
  })
  .input(
    z.object({
      address: z.string(),
      tokenId: z.string(),
      ergAmount: z.coerce.bigint().pipe(z.int64()),
      tokenAmount: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
