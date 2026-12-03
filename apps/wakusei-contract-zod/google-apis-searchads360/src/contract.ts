import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema,
  GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema,
} from './components'

export const contract = {
  getV0CustomersCustomerIdCustomColumns: oc
    .route({
      method: 'GET',
      path: '/v0/customers/{customerId}/customColumns',
      tags: ['customers'],
      description: 'Returns all the custom columns associated with the customer in full detail.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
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
    .output(GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema),
  postV0CustomersCustomerIdSearchAds360Search: oc
    .route({
      method: 'POST',
      path: '/v0/customers/{customerId}/searchAds360:search',
      tags: ['customers'],
      description:
        'Returns all rows that match the search query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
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
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema),
  postV0CustomersCustomerIdSearchAds360SearchStream: oc
    .route({
      method: 'POST',
      path: '/v0/customers/{customerId}/searchAds360:searchStream',
      tags: ['customers'],
      description:
        'Returns all rows that match the search stream query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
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
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema),
  postV0SearchAds360FieldsSearch: oc
    .route({
      method: 'POST',
      path: '/v0/searchAds360Fields:search',
      tags: ['searchAds360Fields'],
      description:
        'Returns all fields that match the search query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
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
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema),
  getV0ResourceName: oc
    .route({
      method: 'GET',
      path: '/v0/{resourceName}',
      tags: ['searchAds360Fields'],
      description:
        'Returns just the requested field. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QuotaError]() [RequestError]()',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceName: z.string(),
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
    .output(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema),
}
