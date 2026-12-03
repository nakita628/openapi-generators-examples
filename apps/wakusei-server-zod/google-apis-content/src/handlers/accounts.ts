import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountCredentialsSchema,
  AccountLabelSchema,
  AccountReturnCarrierSchema,
  AccountsAuthInfoResponseSchema,
  AccountsCustomBatchRequestEntrySchema,
  AccountsCustomBatchResponseSchema,
  ListAccountLabelsResponseSchema,
  ListAccountReturnCarrierResponseSchema,
} from '../components'

export const getAccountsAuthinfo = os
  .route({
    method: 'GET',
    path: '/accounts/authinfo',
    tags: ['accounts'],
    description: 'Returns information about the authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(AccountsAuthInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsBatch = os
  .route({
    method: 'POST',
    path: '/accounts/batch',
    tags: ['accounts'],
    description:
      'Retrieves, inserts, updates, and deletes multiple Merchant Center (sub-)accounts in a single request.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      entries: z
        .array(AccountsCustomBatchRequestEntrySchema)
        .meta({ description: 'The request entries to be processed in the batch.' })
        .exactOptional(),
    }),
  )
  .output(AccountsCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdCredentials = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/credentials',
    tags: ['accounts'],
    description:
      'Uploads credentials for the Merchant Center account. If credentials already exist for this Merchant Center account and purpose, this method updates them.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      accessToken: z.string().meta({ description: 'An OAuth access token.' }).exactOptional(),
      expiresIn: z
        .string()
        .meta({
          description:
            'The amount of time, in seconds, after which the access token is no longer valid.',
        })
        .exactOptional(),
      purpose: z
        .enum([
          'ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED',
          'SHOPIFY_ORDER_MANAGEMENT',
          'SHOPIFY_INTEGRATION',
        ])
        .meta({ description: 'Indicates to Google how Google should use these OAuth tokens.' })
        .exactOptional(),
    }),
  )
  .output(AccountCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdLabels = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/labels',
    tags: ['accounts'],
    description: 'Lists the labels assigned to an account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListAccountLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdLabels = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/labels',
    tags: ['accounts'],
    description: 'Creates a new label, not assigned to any account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      description: z
        .string()
        .meta({ description: 'The description of this label.' })
        .exactOptional(),
      labelId: z
        .string()
        .meta({ description: 'Output only. The ID of the label.', readOnly: true })
        .exactOptional(),
      labelType: z
        .enum(['LABEL_TYPE_UNSPECIFIED', 'MANUAL', 'AUTOMATIC'])
        .meta({ description: 'Output only. The type of this label.', readOnly: true })
        .exactOptional(),
      name: z.string().meta({ description: 'The display name of this label.' }).exactOptional(),
    }),
  )
  .output(AccountLabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountIdLabelsLabelId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{accountId}/labels/{labelId}',
    tags: ['accounts'],
    description: 'Deletes a label and removes it from all accounts to which it was assigned.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      labelId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsAccountIdLabelsLabelId = os
  .route({
    method: 'PATCH',
    path: '/accounts/{accountId}/labels/{labelId}',
    tags: ['accounts'],
    description: 'Updates a label.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      labelId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      description: z
        .string()
        .meta({ description: 'The description of this label.' })
        .exactOptional(),
      labelType: z
        .enum(['LABEL_TYPE_UNSPECIFIED', 'MANUAL', 'AUTOMATIC'])
        .meta({ description: 'Output only. The type of this label.', readOnly: true })
        .exactOptional(),
      name: z.string().meta({ description: 'The display name of this label.' }).exactOptional(),
    }),
  )
  .output(AccountLabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdReturncarrier = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/returncarrier',
    tags: ['accounts'],
    description: 'Lists available return carriers in the merchant account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ListAccountReturnCarrierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdReturncarrier = os
  .route({
    method: 'POST',
    path: '/accounts/{accountId}/returncarrier',
    tags: ['accounts'],
    description: 'Links return carrier to a merchant account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      carrierAccountId: z
        .string()
        .meta({
          description:
            'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
          readOnly: true,
        })
        .exactOptional(),
      carrierAccountName: z
        .string()
        .meta({ description: 'Name of the carrier account.' })
        .exactOptional(),
      carrierAccountNumber: z
        .string()
        .meta({ description: 'Number of the carrier account.' })
        .exactOptional(),
      carrierCode: z
        .enum(['CARRIER_CODE_UNSPECIFIED', 'FEDEX', 'UPS'])
        .meta({ description: 'The carrier code enum. Accepts the values FEDEX or UPS.' })
        .exactOptional(),
    }),
  )
  .output(AccountReturnCarrierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountIdReturncarrierCarrierAccountId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{accountId}/returncarrier/{carrierAccountId}',
    tags: ['accounts'],
    description: 'Delete a return carrier in the merchant account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      carrierAccountId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsAccountIdReturncarrierCarrierAccountId = os
  .route({
    method: 'PATCH',
    path: '/accounts/{accountId}/returncarrier/{carrierAccountId}',
    tags: ['accounts'],
    description: 'Updates a return carrier in the merchant account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      carrierAccountId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      carrierAccountName: z
        .string()
        .meta({ description: 'Name of the carrier account.' })
        .exactOptional(),
      carrierAccountNumber: z
        .string()
        .meta({ description: 'Number of the carrier account.' })
        .exactOptional(),
      carrierCode: z
        .enum(['CARRIER_CODE_UNSPECIFIED', 'FEDEX', 'UPS'])
        .meta({ description: 'The carrier code enum. Accepts the values FEDEX or UPS.' })
        .exactOptional(),
    }),
  )
  .output(AccountReturnCarrierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
