import { os } from '@orpc/server'
import * as z from 'zod'
import { GrantOfferSchema, GrantOffersSchema } from '../components'

export const getGrantOffers = os
  .route({
    method: 'GET',
    path: '/grantOffers',
    tags: ['Grant offers'],
    summary: 'Get all available static offers',
    description:
      'Returns a list of all [static offers](https://docs.adyen.com/capital/get-grant-offers/static-offers) available for `accountHolderId` specified as a query parameter. This also includes static offers created for financing amounts that the user selected from [dynamic offers](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/).',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(z.object({ accountHolderId: z.string().min(1) }))
  .output(GrantOffersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGrantOffersId = os
  .route({
    method: 'GET',
    path: '/grantOffers/{id}',
    tags: ['Grant offers'],
    summary: 'Get the details of a static offer',
    description: 'Returns the details of the specified static offer.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(GrantOfferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
