import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        customerId: v.string(),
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
      v.object({
        customerId: v.string(),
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
      v.object({
        customerId: v.string(),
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
      v.object({
        resourceName: v.string(),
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
    .output(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema),
}
