import { os } from '@orpc/server'
import * as v from 'valibot'
import { AftermarketListingActionSchema, AftermarketListingExpiryCreateSchema } from '../components'

export const deleteV1AftermarketListings = os
  .route({
    method: 'DELETE',
    path: '/v1/aftermarket/listings',
    tags: ['v1'],
    summary: 'Remove listings from GoDaddy Auction',
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      domains: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(AftermarketListingActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AftermarketListingsExpiry = os
  .route({
    method: 'POST',
    path: '/v1/aftermarket/listings/expiry',
    tags: ['v1'],
    summary: 'Add expiry listings into GoDaddy Auction',
    successDescription: 'Request was successful',
  })
  .input(v.array(AftermarketListingExpiryCreateSchema))
  .output(AftermarketListingActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
