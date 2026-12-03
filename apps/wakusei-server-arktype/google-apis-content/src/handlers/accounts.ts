import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'entries?': type(AccountsCustomBatchRequestEntrySchema)
        .array()
        .describe('The request entries to be processed in the batch.'),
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
    type({
      accountId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'accessToken?': type('string').describe('An OAuth access token.'),
      'expiresIn?': type('string').describe(
        'The amount of time, in seconds, after which the access token is no longer valid.',
      ),
      'purpose?': type(
        "'ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED' | 'SHOPIFY_ORDER_MANAGEMENT' | 'SHOPIFY_INTEGRATION'",
      ).describe('Indicates to Google how Google should use these OAuth tokens.'),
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
    type({
      accountId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      accountId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'description?': type('string').describe('The description of this label.'),
      'labelId?': type('string').describe('Output only. The ID of the label.'),
      'labelType?': type("'LABEL_TYPE_UNSPECIFIED' | 'MANUAL' | 'AUTOMATIC'").describe(
        'Output only. The type of this label.',
      ),
      'name?': type('string').describe('The display name of this label.'),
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
    type({
      accountId: type('string'),
      labelId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      accountId: type('string'),
      labelId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'description?': type('string').describe('The description of this label.'),
      'labelType?': type("'LABEL_TYPE_UNSPECIFIED' | 'MANUAL' | 'AUTOMATIC'").describe(
        'Output only. The type of this label.',
      ),
      'name?': type('string').describe('The display name of this label.'),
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
    type({
      accountId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      accountId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'carrierAccountId?': type('string').describe(
        'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
      ),
      'carrierAccountName?': type('string').describe('Name of the carrier account.'),
      'carrierAccountNumber?': type('string').describe('Number of the carrier account.'),
      'carrierCode?': type("'CARRIER_CODE_UNSPECIFIED' | 'FEDEX' | 'UPS'").describe(
        'The carrier code enum. Accepts the values FEDEX or UPS.',
      ),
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
    type({
      accountId: type('string'),
      carrierAccountId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      accountId: type('string'),
      carrierAccountId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'carrierAccountName?': type('string').describe('Name of the carrier account.'),
      'carrierAccountNumber?': type('string').describe('Number of the carrier account.'),
      'carrierCode?': type("'CARRIER_CODE_UNSPECIFIED' | 'FEDEX' | 'UPS'").describe(
        'The carrier code enum. Accepts the values FEDEX or UPS.',
      ),
    }),
  )
  .output(AccountReturnCarrierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
