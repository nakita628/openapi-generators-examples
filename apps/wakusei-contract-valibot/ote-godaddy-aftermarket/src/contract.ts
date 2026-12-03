import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { AftermarketListingActionSchema, AftermarketListingExpiryCreateSchema } from './components'

export const contract = {
  deleteV1AftermarketListings: oc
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
    .output(AftermarketListingActionSchema),
  postV1AftermarketListingsExpiry: oc
    .route({
      method: 'POST',
      path: '/v1/aftermarket/listings/expiry',
      tags: ['v1'],
      summary: 'Add expiry listings into GoDaddy Auction',
      successDescription: 'Request was successful',
    })
    .input(v.array(AftermarketListingExpiryCreateSchema))
    .output(AftermarketListingActionSchema),
}
