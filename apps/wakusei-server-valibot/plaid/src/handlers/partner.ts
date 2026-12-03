import { os } from '@orpc/server'
import {
  PartnerCustomerCreateRequestSchema,
  PartnerCustomerCreateResponseSchema,
  PartnerCustomerEnableRequestSchema,
  PartnerCustomerEnableResponseSchema,
  PartnerCustomerGetRequestSchema,
  PartnerCustomerGetResponseSchema,
  PartnerCustomerOAuthInstitutionsGetRequestSchema,
  PartnerCustomerOAuthInstitutionsGetResponseSchema,
  PartnerCustomerRemoveRequestSchema,
  PartnerCustomerRemoveResponseSchema,
} from '../components'

export const postPartnerCustomerCreate = os
  .route({
    method: 'POST',
    path: '/partner/customer/create',
    tags: ['plaid'],
    summary: 'Creates a new end customer for a Plaid reseller.',
    description:
      'The `/partner/customer/create` endpoint is used by reseller partners to create end customers. To create end customers, it should be called in the Production environment only, even when creating Sandbox API keys. If called in the Sandbox environment, it will return a sample response, but no customer will be created and the API keys will not be valid.',
  })
  .input(PartnerCustomerCreateRequestSchema)
  .output(PartnerCustomerCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPartnerCustomerGet = os
  .route({
    method: 'POST',
    path: '/partner/customer/get',
    tags: ['plaid'],
    summary: "Returns a Plaid reseller's end customer.",
    description:
      'The `/partner/customer/get` endpoint is used by reseller partners to retrieve data about a single end customer.',
  })
  .input(PartnerCustomerGetRequestSchema)
  .output(PartnerCustomerGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPartnerCustomerEnable = os
  .route({
    method: 'POST',
    path: '/partner/customer/enable',
    tags: ['plaid'],
    summary: "Enables a Plaid reseller's end customer in the Production environment.",
    description:
      'The `/partner/customer/enable` endpoint is used by reseller partners to enable an end customer in the full Production environment.',
  })
  .input(PartnerCustomerEnableRequestSchema)
  .output(PartnerCustomerEnableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPartnerCustomerRemove = os
  .route({
    method: 'POST',
    path: '/partner/customer/remove',
    tags: ['plaid'],
    summary: "Removes a Plaid reseller's end customer.",
    description:
      'The `/partner/customer/remove` endpoint is used by reseller partners to remove an end customer. Removing an end customer will remove it from view in the Plaid Dashboard and deactivate its API keys. This endpoint can only be used to remove an end customer that has not yet been enabled in full Production.',
  })
  .input(PartnerCustomerRemoveRequestSchema)
  .output(PartnerCustomerRemoveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPartnerCustomerOauthInstitutionsGet = os
  .route({
    method: 'POST',
    path: '/partner/customer/oauth_institutions/get',
    tags: ['plaid'],
    summary: 'Returns OAuth-institution registration information for a given end customer.',
    description:
      'The `/partner/customer/oauth_institutions/get` endpoint is used by reseller partners to retrieve OAuth-institution registration information about a single end customer. To learn how to set up a webhook to listen to status update events, visit the [reseller documentation](https://plaid.com/docs/account/resellers/#enabling-end-customers).',
  })
  .input(PartnerCustomerOAuthInstitutionsGetRequestSchema)
  .output(PartnerCustomerOAuthInstitutionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
