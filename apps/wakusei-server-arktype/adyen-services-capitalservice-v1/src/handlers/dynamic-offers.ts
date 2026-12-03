import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AmountSchema,
  CalculatedGrantOfferSchema,
  FinancingTypeSchema,
  GetDynamicOffersResponseSchema,
  GrantOfferSchema,
} from '../components'

export const getDynamicOffers = os
  .route({
    method: 'GET',
    path: '/dynamicOffers',
    tags: ['Dynamic offers'],
    summary: 'Get all available dynamic offers',
    description:
      'Returns a list of all [dynamic offers](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/) available for `accountHolderId` specified as a query parameter.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    type({
      accountHolderId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'financingType?': FinancingTypeSchema,
    }),
  )
  .output(GetDynamicOffersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDynamicOffersIdCalculate = os
  .route({
    method: 'POST',
    path: '/dynamicOffers/{id}/calculate',
    tags: ['Dynamic offers'],
    summary: 'Calculate a preliminary offer for a selected financing amount',
    description:
      'Calculates a preliminary offer for the financing amount that the user selected from a [dynamic offer](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/). The preliminary offer is for informational purposes only and cannot be used to initiate a grant.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 120 requests per minute.\n\n- Test environments: 120 requests per minute.\n\n',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      amount: AmountSchema,
    }),
  )
  .output(CalculatedGrantOfferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDynamicOffersIdGrantOffer = os
  .route({
    method: 'POST',
    path: '/dynamicOffers/{id}/grantOffer',
    tags: ['Dynamic offers'],
    summary: 'Create a static offer for a selected financing amount',
    description:
      'Creates a static offer for the financing amount that the user selected from the [dynamic offer](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/).\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 30 requests per minute.\n\n- Test environments: 30 requests per minute.\n\n',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      amount: AmountSchema,
    }),
  )
  .output(GrantOfferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
