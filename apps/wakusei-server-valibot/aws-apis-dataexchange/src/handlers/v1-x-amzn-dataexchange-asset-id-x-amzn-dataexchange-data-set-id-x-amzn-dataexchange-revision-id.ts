import { os } from '@orpc/server'
import * as v from 'valibot'
import { SendApiAssetResponseSchema, StringSchema } from '../components'

export const postV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId =
  os
    .route({
      method: 'POST',
      path: '/v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
      description:
        'This operation invokes an API Gateway API asset. The request is proxied to the provider’s API Gateway API.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        QueryStringParameters: v.optional(v.record(v.string(), StringSchema)),
        Body: v.optional(v.pipe(v.string(), v.description('The request body.'))),
        'x-amzn-dataexchange-header-': v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
            ),
          ),
        ),
      }),
    )
    .output(SendApiAssetResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
