import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        domains: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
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
    .input(type(AftermarketListingExpiryCreateSchema).array())
    .output(AftermarketListingActionSchema),
}
