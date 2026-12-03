import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        domains: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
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
    .input(z.array(AftermarketListingExpiryCreateSchema))
    .output(AftermarketListingActionSchema),
}
