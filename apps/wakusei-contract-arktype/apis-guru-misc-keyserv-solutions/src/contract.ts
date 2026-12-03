import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ApiCredentialsSchema,
  ApiKeySchema,
  CountOfSchema,
  CurrentKeySchema,
  ExpirySchema,
  FindCredentialsSchema,
  KeyViewSchema,
  ProductCreateModifySchema,
  ProductViewSchema,
  SubscriptionCreateModifySchema,
  SubscriptionViewSchema,
} from './components'

export const contract = {
  getV1KeysApiCurrentSerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Current/{serial}', tags: ['KeysApi'] })
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type(CurrentKeySchema).or('null')),
  getV1KeysApiCustomSerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Custom/{serial}', tags: ['KeysApi'] })
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
  getV1KeysApiExpirySerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Expiry/{serial}', tags: ['KeysApi'] })
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type(ExpirySchema).or('null')),
  getV1KeysApiFindSerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Find/{serial}', tags: ['KeysApi'] })
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type(KeyViewSchema).or('null')),
  postV1ProductsApi: oc
    .route({ method: 'POST', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
    .input(type(ProductCreateModifySchema).or('null')),
  patchV1ProductsApi: oc
    .route({ method: 'PATCH', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
    .input(type(ProductCreateModifySchema).or('null')),
  postV1ProductsApiCount: oc
    .route({ method: 'POST', path: '/v1/ProductsApi/Count', tags: ['ProductsApi'] })
    .input(type(ApiKeySchema).or('null'))
    .output(type(CountOfSchema).or('null')),
  postV1ProductsApiFind: oc
    .route({ method: 'POST', path: '/v1/ProductsApi/Find', tags: ['ProductsApi'] })
    .input(
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).or('null'),
        ),
      }),
    )
    .output(type(ProductViewSchema).or('null')),
  postV1ProductsApiList: oc
    .route({ method: 'POST', path: '/v1/ProductsApi/List', tags: ['ProductsApi'] })
    .input(
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).or('null'),
        ),
      }),
    )
    .output(type(type(ProductViewSchema).array()).or('null')),
  postV1ProductsApiSave: oc
    .route({
      method: 'POST',
      path: '/v1/ProductsApi/Save',
      tags: ['ProductsApi'],
      successStatus: 201,
    })
    .input(type(ProductCreateModifySchema).or('null'))
    .output(type(ProductViewSchema).or('null')),
  postV1ProductsApiSerial: oc
    .route({
      method: 'POST',
      path: '/v1/ProductsApi/{serial}',
      tags: ['ProductsApi'],
      successStatus: 204,
    })
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
  deleteV1ProductsApiSerial: oc
    .route({
      method: 'DELETE',
      path: '/v1/ProductsApi/{serial}',
      tags: ['ProductsApi'],
      successStatus: 204,
    })
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
  postV1SubscriptionsApi: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(type(SubscriptionCreateModifySchema).or('null')),
  putV1SubscriptionsApi: oc
    .route({
      method: 'PUT',
      path: '/v1/SubscriptionsApi',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(type(SubscriptionCreateModifySchema).or('null')),
  postV1SubscriptionsApiCount: oc
    .route({ method: 'POST', path: '/v1/SubscriptionsApi/Count', tags: ['SubscriptionsApi'] })
    .input(type(ApiCredentialsSchema).or('null'))
    .output(type(CountOfSchema).or('null')),
  postV1SubscriptionsApiDisable: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi/Disable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(type(FindCredentialsSchema).or('null')),
  patchV1SubscriptionsApiDisable: oc
    .route({
      method: 'PATCH',
      path: '/v1/SubscriptionsApi/Disable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(type(FindCredentialsSchema).or('null')),
  postV1SubscriptionsApiEnable: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi/Enable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(type(FindCredentialsSchema).or('null')),
  patchV1SubscriptionsApiEnable: oc
    .route({
      method: 'PATCH',
      path: '/v1/SubscriptionsApi/Enable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(type(FindCredentialsSchema).or('null')),
  postV1SubscriptionsApiFind: oc
    .route({ method: 'POST', path: '/v1/SubscriptionsApi/Find', tags: ['SubscriptionsApi'] })
    .input(type(FindCredentialsSchema).or('null'))
    .output(type(SubscriptionViewSchema).or('null')),
  postV1SubscriptionsApiList: oc
    .route({ method: 'POST', path: '/v1/SubscriptionsApi/List', tags: ['SubscriptionsApi'] })
    .input(
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).or('null'),
        ),
      }),
    )
    .output(type(type(SubscriptionViewSchema).array()).or('null')),
  postV1SubscriptionsApiSave: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi/Save',
      tags: ['SubscriptionsApi'],
      successStatus: 201,
    })
    .input(type(SubscriptionCreateModifySchema).or('null'))
    .output(type(KeyViewSchema).or('null')),
  postV1SubscriptionsApiSerial: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi/{serial}',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        keep: type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
  deleteV1SubscriptionsApiSerial: oc
    .route({
      method: 'DELETE',
      path: '/v1/SubscriptionsApi/{serial}',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        keep: type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
}
