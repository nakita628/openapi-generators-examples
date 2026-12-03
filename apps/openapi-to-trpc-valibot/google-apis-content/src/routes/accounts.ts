import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAuthinfo: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    )
    .output(AccountsAuthInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsBatch: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          entries: v.pipe(
            v.array(AccountsCustomBatchRequestEntrySchema),
            v.description('The request entries to be processed in the batch.'),
          ),
        }),
      ),
    )
    .output(AccountsCustomBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdCredentials: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdLabels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAccountLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdLabels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of this label.')),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdLabelsLabelId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.string(),
        labelId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdLabelsLabelId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.string(),
        labelId: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of this label.')),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdReturncarrier: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.string(),
      }),
    )
    .output(ListAccountReturnCarrierResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdReturncarrier: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdReturncarrierCarrierAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.string(),
        carrierAccountId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdReturncarrierCarrierAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.string(),
        carrierAccountId: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
