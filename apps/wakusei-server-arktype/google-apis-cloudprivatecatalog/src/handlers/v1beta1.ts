import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV1beta1ResourceCatalogsSearch = os
  .route({
    method: 'GET',
    path: '/v1beta1/{resource}/catalogs:search',
    tags: ['organizations'],
    description:
      'Search Catalog resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'oauth_token?': type('string'),
      'callback?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'key?': type('string'),
      'access_token?': type('string'),
      'upload_protocol?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'query?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ResourceProductsSearch = os
  .route({
    method: 'GET',
    path: '/v1beta1/{resource}/products:search',
    tags: ['organizations'],
    description:
      'Search Product resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'oauth_token?': type('string'),
      'callback?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'key?': type('string'),
      'access_token?': type('string'),
      'upload_protocol?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'query?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ResourceVersionsSearch = os
  .route({
    method: 'GET',
    path: '/v1beta1/{resource}/versions:search',
    tags: ['organizations'],
    description:
      'Search Version resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'oauth_token?': type('string'),
      'callback?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'key?': type('string'),
      'access_token?': type('string'),
      'upload_protocol?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'fields?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'query?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
