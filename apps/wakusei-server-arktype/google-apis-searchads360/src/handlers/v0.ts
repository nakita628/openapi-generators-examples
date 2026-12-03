import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema,
  GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema,
} from '../components'

export const getV0CustomersCustomerIdCustomColumns = os
  .route({
    method: 'GET',
    path: '/v0/customers/{customerId}/customColumns',
    tags: ['customers'],
    description: 'Returns all the custom columns associated with the customer in full detail.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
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
  .output(GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0CustomersCustomerIdSearchAds360Search = os
  .route({
    method: 'POST',
    path: '/v0/customers/{customerId}/searchAds360:search',
    tags: ['customers'],
    description:
      'Returns all rows that match the search query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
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
      'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
      ),
      'pageToken?': type('string').describe(
        'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
      ),
      'query?': type('string').describe('Required. The query string.'),
      'returnTotalResultsCount?': type('boolean').describe(
        'If true, the total number of results that match the query ignoring the LIMIT clause will be included in the response. Default is false.',
      ),
      'summaryRowSetting?': type(
        "'UNSPECIFIED' | 'UNKNOWN' | 'NO_SUMMARY_ROW' | 'SUMMARY_ROW_WITH_RESULTS' | 'SUMMARY_ROW_ONLY'",
      ).describe(
        'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
      ),
      'validateOnly?': type('boolean').describe(
        'If true, the request is validated but not executed.',
      ),
    }),
  )
  .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0CustomersCustomerIdSearchAds360SearchStream = os
  .route({
    method: 'POST',
    path: '/v0/customers/{customerId}/searchAds360:searchStream',
    tags: ['customers'],
    description:
      'Returns all rows that match the search stream query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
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
      'batchSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The number of rows that are returned in each stream response batch. When too large batch is requested, the server may decide to further limit the number of returned rows.',
      ),
      'query?': type('string').describe('Required. The query string.'),
      'summaryRowSetting?': type(
        "'UNSPECIFIED' | 'UNKNOWN' | 'NO_SUMMARY_ROW' | 'SUMMARY_ROW_WITH_RESULTS' | 'SUMMARY_ROW_ONLY'",
      ).describe(
        'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
      ),
    }),
  )
  .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV0SearchAds360FieldsSearch = os
  .route({
    method: 'POST',
    path: '/v0/searchAds360Fields:search',
    tags: ['searchAds360Fields'],
    description:
      'Returns all fields that match the search query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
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
      'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
      ),
      'pageToken?': type('string').describe(
        'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
      ),
      'query?': type('string').describe('Required. The query string.'),
    }),
  )
  .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV0ResourceName = os
  .route({
    method: 'GET',
    path: '/v0/{resourceName}',
    tags: ['searchAds360Fields'],
    description:
      'Returns just the requested field. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QuotaError]() [RequestError]()',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resourceName: type('string'),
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
  .output(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
