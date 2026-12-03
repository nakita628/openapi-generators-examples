import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema,
  GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v0Router = t.router({
  getV0CustomersCustomerIdCustomColumns: t.procedure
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
        customerId: z.string(),
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0CustomersCustomerIdSearchAds360Search: t.procedure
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
        customerId: z.string(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
          })
          .exactOptional(),
        query: z.string().meta({ description: 'Required. The query string.' }).exactOptional(),
        returnTotalResultsCount: z
          .boolean()
          .meta({
            description:
              'If true, the total number of results that match the query ignoring the LIMIT clause will be included in the response. Default is false.',
          })
          .exactOptional(),
        summaryRowSetting: z
          .enum([
            'UNSPECIFIED',
            'UNKNOWN',
            'NO_SUMMARY_ROW',
            'SUMMARY_ROW_WITH_RESULTS',
            'SUMMARY_ROW_ONLY',
          ])
          .meta({
            description:
              'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
          })
          .exactOptional(),
        validateOnly: z
          .boolean()
          .meta({ description: 'If true, the request is validated but not executed.' })
          .exactOptional(),
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0CustomersCustomerIdSearchAds360SearchStream: t.procedure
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
        customerId: z.string(),
        batchSize: z
          .int32()
          .meta({
            description:
              'The number of rows that are returned in each stream response batch. When too large batch is requested, the server may decide to further limit the number of returned rows.',
          })
          .exactOptional(),
        query: z.string().meta({ description: 'Required. The query string.' }).exactOptional(),
        summaryRowSetting: z
          .enum([
            'UNSPECIFIED',
            'UNKNOWN',
            'NO_SUMMARY_ROW',
            'SUMMARY_ROW_WITH_RESULTS',
            'SUMMARY_ROW_ONLY',
          ])
          .meta({
            description:
              'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0SearchAds360FieldsSearch: t.procedure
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
        pageSize: z
          .int32()
          .meta({
            description:
              'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
          })
          .exactOptional(),
        query: z.string().meta({ description: 'Required. The query string.' }).exactOptional(),
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0ResourceName: t.procedure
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
        resourceName: z.string(),
      }),
    )
    .output(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
