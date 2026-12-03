import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getV1beta1ResourceCatalogsSearch: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{resource}/catalogs:search',
      tags: ['organizations'],
      description:
        'Search Catalog resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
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
        query: v.optional(v.string()),
      }),
    ),
  getV1beta1ResourceProductsSearch: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{resource}/products:search',
      tags: ['organizations'],
      description:
        'Search Product resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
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
        query: v.optional(v.string()),
      }),
    ),
  getV1beta1ResourceVersionsSearch: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{resource}/versions:search',
      tags: ['organizations'],
      description:
        'Search Version resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
        alt: v.optional(v.optional(v.picklist(['json', 'media', 'proto']), 'json')),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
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
        query: v.optional(v.string()),
      }),
    ),
}
