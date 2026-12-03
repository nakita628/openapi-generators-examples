import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      entries: v.optional(
        v.pipe(
          v.array(AccountsCustomBatchRequestEntrySchema),
          v.description('The request entries to be processed in the batch.'),
        ),
      ),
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
    v.object({
      accountId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      accessToken: v.optional(v.pipe(v.string(), v.description('An OAuth access token.'))),
      expiresIn: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The amount of time, in seconds, after which the access token is no longer valid.',
          ),
        ),
      ),
      purpose: v.optional(
        v.pipe(
          v.picklist([
            'ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED',
            'SHOPIFY_ORDER_MANAGEMENT',
            'SHOPIFY_INTEGRATION',
          ]),
          v.description('Indicates to Google how Google should use these OAuth tokens.'),
        ),
      ),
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
    v.object({
      accountId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      description: v.optional(v.pipe(v.string(), v.description('The description of this label.'))),
      labelId: v.optional(
        v.pipe(
          v.string(),
          v.description('Output only. The ID of the label.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      labelType: v.optional(
        v.pipe(
          v.picklist(['LABEL_TYPE_UNSPECIFIED', 'MANUAL', 'AUTOMATIC']),
          v.description('Output only. The type of this label.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The display name of this label.'))),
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
    v.object({
      accountId: v.string(),
      labelId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      labelId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      description: v.optional(v.pipe(v.string(), v.description('The description of this label.'))),
      labelType: v.optional(
        v.pipe(
          v.picklist(['LABEL_TYPE_UNSPECIFIED', 'MANUAL', 'AUTOMATIC']),
          v.description('Output only. The type of this label.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The display name of this label.'))),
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
    v.object({
      accountId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      carrierAccountId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      carrierAccountName: v.optional(
        v.pipe(v.string(), v.description('Name of the carrier account.')),
      ),
      carrierAccountNumber: v.optional(
        v.pipe(v.string(), v.description('Number of the carrier account.')),
      ),
      carrierCode: v.optional(
        v.pipe(
          v.picklist(['CARRIER_CODE_UNSPECIFIED', 'FEDEX', 'UPS']),
          v.description('The carrier code enum. Accepts the values FEDEX or UPS.'),
        ),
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
    v.object({
      accountId: v.string(),
      carrierAccountId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      carrierAccountId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      carrierAccountName: v.optional(
        v.pipe(v.string(), v.description('Name of the carrier account.')),
      ),
      carrierAccountNumber: v.optional(
        v.pipe(v.string(), v.description('Number of the carrier account.')),
      ),
      carrierCode: v.optional(
        v.pipe(
          v.picklist(['CARRIER_CODE_UNSPECIFIED', 'FEDEX', 'UPS']),
          v.description('The carrier code enum. Accepts the values FEDEX or UPS.'),
        ),
      ),
    }),
  )
  .output(AccountReturnCarrierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
