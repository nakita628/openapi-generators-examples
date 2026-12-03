import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema } from './components'

export const contract = {
  getV1beta1ParentDeliveryData: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/deliveryData',
      tags: ['projects'],
      description: 'List aggregate delivery data for the given Android application.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        parent: type('string'),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema),
}
