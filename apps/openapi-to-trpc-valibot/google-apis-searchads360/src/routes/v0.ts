import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        customerId: v.string(),
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0CustomersCustomerIdSearchAds360Search: t.procedure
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
        customerId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
            ),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.description('Required. The query string.'))),
        returnTotalResultsCount: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the total number of results that match the query ignoring the LIMIT clause will be included in the response. Default is false.',
            ),
          ),
        ),
        summaryRowSetting: v.optional(
          v.pipe(
            v.picklist([
              'UNSPECIFIED',
              'UNKNOWN',
              'NO_SUMMARY_ROW',
              'SUMMARY_ROW_WITH_RESULTS',
              'SUMMARY_ROW_ONLY',
            ]),
            v.description(
              'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
            ),
          ),
        ),
        validateOnly: v.optional(
          v.pipe(v.boolean(), v.description('If true, the request is validated but not executed.')),
        ),
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0CustomersCustomerIdSearchAds360SearchStream: t.procedure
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
        customerId: v.string(),
        batchSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of rows that are returned in each stream response batch. When too large batch is requested, the server may decide to further limit the number of returned rows.',
            ),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.description('Required. The query string.'))),
        summaryRowSetting: v.optional(
          v.pipe(
            v.picklist([
              'UNSPECIFIED',
              'UNKNOWN',
              'NO_SUMMARY_ROW',
              'SUMMARY_ROW_WITH_RESULTS',
              'SUMMARY_ROW_ONLY',
            ]),
            v.description(
              'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0SearchAds360FieldsSearch: t.procedure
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
          pageSize: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
            ),
          ),
          pageToken: v.pipe(
            v.string(),
            v.description(
              'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
            ),
          ),
          query: v.pipe(v.string(), v.description('Required. The query string.')),
        }),
      ),
    )
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0ResourceName: t.procedure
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
        resourceName: v.string(),
      }),
    )
    .output(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
