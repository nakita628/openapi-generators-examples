import { os } from '@orpc/server'
import * as v from 'valibot'
import { GrantOfferSchema, GrantOffersSchema } from '../components'

export const getGrantOffers = os
  .route({
    method: 'GET',
    path: '/grantOffers',
    tags: ['Grant offers'],
    summary: 'Get all available grant offers',
    description:
      'Returns a list of all [grant offers](https://docs.adyen.com/platforms/capital#grant-offers) available for `accountHolderId` specified as a query parameter.',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ accountHolderId: v.string() }))
  .output(GrantOffersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGrantOffersGrantOfferId = os
  .route({
    method: 'GET',
    path: '/grantOffers/{grantOfferId}',
    tags: ['Grant offers'],
    summary: 'Get a grant offer',
    description: 'Returns the details of a single grant offer.',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ grantOfferId: v.string() }))
  .output(GrantOfferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
