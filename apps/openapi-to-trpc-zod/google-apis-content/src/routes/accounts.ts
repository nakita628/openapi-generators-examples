import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAuthinfo: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AccountsAuthInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsBatch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdCredentials: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdLabels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAccountLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdLabels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdLabelsLabelId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string(),
        labelId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdLabelsLabelId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string(),
        labelId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdReturncarrier: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string(),
      }),
    )
    .output(ListAccountReturnCarrierResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdReturncarrier: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdReturncarrierCarrierAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string(),
        carrierAccountId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdReturncarrierCarrierAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string(),
        carrierAccountId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
