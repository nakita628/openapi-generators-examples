import { os } from '@orpc/server'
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
} from '../components'

export const getV1KeysApiCurrentSerial = os
  .route({ method: 'GET', path: '/v1/KeysApi/Current/{serial}', tags: ['KeysApi'] })
  .input(
    type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(type(CurrentKeySchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KeysApiCustomSerial = os
  .route({ method: 'GET', path: '/v1/KeysApi/Custom/{serial}', tags: ['KeysApi'] })
  .input(
    type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KeysApiExpirySerial = os
  .route({ method: 'GET', path: '/v1/KeysApi/Expiry/{serial}', tags: ['KeysApi'] })
  .input(
    type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(type(ExpirySchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KeysApiFindSerial = os
  .route({ method: 'GET', path: '/v1/KeysApi/Find/{serial}', tags: ['KeysApi'] })
  .input(
    type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(type(KeyViewSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApi = os
  .route({ method: 'POST', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
  .input(type(ProductCreateModifySchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProductsApi = os
  .route({ method: 'PATCH', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
  .input(type(ProductCreateModifySchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiCount = os
  .route({ method: 'POST', path: '/v1/ProductsApi/Count', tags: ['ProductsApi'] })
  .input(type(ApiKeySchema).or('null'))
  .output(type(CountOfSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiFind = os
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
  .output(type(ProductViewSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiList = os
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
  .output(type(type(ProductViewSchema).array()).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiSave = os
  .route({
    method: 'POST',
    path: '/v1/ProductsApi/Save',
    tags: ['ProductsApi'],
    successStatus: 201,
  })
  .input(type(ProductCreateModifySchema).or('null'))
  .output(type(ProductViewSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiSerial = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsApiSerial = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApi = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(type(SubscriptionCreateModifySchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SubscriptionsApi = os
  .route({
    method: 'PUT',
    path: '/v1/SubscriptionsApi',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(type(SubscriptionCreateModifySchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiCount = os
  .route({ method: 'POST', path: '/v1/SubscriptionsApi/Count', tags: ['SubscriptionsApi'] })
  .input(type(ApiCredentialsSchema).or('null'))
  .output(type(CountOfSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiDisable = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/Disable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(type(FindCredentialsSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1SubscriptionsApiDisable = os
  .route({
    method: 'PATCH',
    path: '/v1/SubscriptionsApi/Disable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(type(FindCredentialsSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiEnable = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/Enable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(type(FindCredentialsSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1SubscriptionsApiEnable = os
  .route({
    method: 'PATCH',
    path: '/v1/SubscriptionsApi/Enable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(type(FindCredentialsSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiFind = os
  .route({ method: 'POST', path: '/v1/SubscriptionsApi/Find', tags: ['SubscriptionsApi'] })
  .input(type(FindCredentialsSchema).or('null'))
  .output(type(SubscriptionViewSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiList = os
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
  .output(type(type(SubscriptionViewSchema).array()).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiSave = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/Save',
    tags: ['SubscriptionsApi'],
    successStatus: 201,
  })
  .input(type(SubscriptionCreateModifySchema).or('null'))
  .output(type(KeyViewSchema).or('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiSerial = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SubscriptionsApiSerial = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
