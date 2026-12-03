import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AmountSchema,
  CalculatedGrantOfferSchema,
  DisbursementRepaymentInfoUpdateSchema,
  DisbursementSchema,
  DisbursementsSchema,
  FinancingTypeSchema,
  GetDynamicOffersResponseSchema,
  GrantAccountSchema,
  GrantInfoSchema,
  GrantOfferSchema,
  GrantOffersSchema,
  GrantSchema,
  GrantsSchema,
} from './components'

export const contract = {
  getDynamicOffers: oc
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
    .output(GetDynamicOffersResponseSchema),
  postDynamicOffersIdCalculate: oc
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
    .output(CalculatedGrantOfferSchema),
  postDynamicOffersIdGrantOffer: oc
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
    .output(GrantOfferSchema),
  getGrantAccountsId: oc
    .route({
      method: 'GET',
      path: '/grantAccounts/{id}',
      tags: ['Grant accounts'],
      summary: 'Get the information of your grant account',
      description:
        'Returns the details of the specified grant account. This account tracks existing grants in your marketplace or platform.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(type({ id: type('string') }))
    .output(GrantAccountSchema),
  getGrantOffers: oc
    .route({
      method: 'GET',
      path: '/grantOffers',
      tags: ['Grant offers'],
      summary: 'Get all available static offers',
      description:
        'Returns a list of all [static offers](https://docs.adyen.com/capital/get-grant-offers/static-offers) available for `accountHolderId` specified as a query parameter. This also includes static offers created for financing amounts that the user selected from [dynamic offers](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/).',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(
      type({
        accountHolderId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GrantOffersSchema),
  getGrantOffersId: oc
    .route({
      method: 'GET',
      path: '/grantOffers/{id}',
      tags: ['Grant offers'],
      summary: 'Get the details of a static offer',
      description: 'Returns the details of the specified static offer.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(type({ id: type('string') }))
    .output(GrantOfferSchema),
  getGrants: oc
    .route({
      method: 'GET',
      path: '/grants',
      tags: ['Grants'],
      summary: 'Get all the grants of an account holder',
      description: 'Returns a list of all the grants of a specific account holder.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(type({ counterpartyAccountHolderId: type('string') }))
    .output(GrantsSchema),
  postGrants: oc
    .route({
      method: 'POST',
      path: '/grants',
      tags: ['Grants'],
      summary: 'Make a request for a grant',
      description: 'Make a request for a grant on behalf of an account holder.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(GrantInfoSchema)
    .output(GrantSchema),
  getGrantsGrantId: oc
    .route({
      method: 'GET',
      path: '/grants/{grantId}',
      tags: ['Grants'],
      summary: 'Get the details of a grant',
      description: 'Returns the details of the specified grant.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(type({ grantId: type('string') }))
    .output(GrantSchema),
  getGrantsGrantIdDisbursements: oc
    .route({
      method: 'GET',
      path: '/grants/{grantId}/disbursements',
      tags: ['Grants'],
      summary: 'Get all the disbursements of a grant',
      description: 'Returns the disbursements of a specified grant.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(type({ grantId: type('string') }))
    .output(DisbursementsSchema),
  getGrantsGrantIdDisbursementsDisbursementId: oc
    .route({
      method: 'GET',
      path: '/grants/{grantId}/disbursements/{disbursementId}',
      tags: ['Grants'],
      summary: 'Get disbursement details',
      description: 'Returns the details of a disbursement specified in the path.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(type({ grantId: type('string'), disbursementId: type('string') }))
    .output(DisbursementSchema),
  patchGrantsGrantIdDisbursementsDisbursementId: oc
    .route({
      method: 'PATCH',
      path: '/grants/{grantId}/disbursements/{disbursementId}',
      tags: ['Grants'],
      summary: 'Update the repayment configuration of a disbursement',
      description:
        "Update the percentage of your user's net income that is deducted for repaying the grant.",
      successDescription: 'OK - The request has succeeded.',
    })
    .input(
      type({
        grantId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        disbursementId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'repayment?': DisbursementRepaymentInfoUpdateSchema,
      }),
    )
    .output(DisbursementSchema),
}
