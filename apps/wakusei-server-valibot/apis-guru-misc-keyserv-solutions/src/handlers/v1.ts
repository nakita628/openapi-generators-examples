import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      serial: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(v.nullable(v.union([CurrentKeySchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KeysApiCustomSerial = os
  .route({ method: 'GET', path: '/v1/KeysApi/Custom/{serial}', tags: ['KeysApi'] })
  .input(
    v.object({
      serial: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KeysApiExpirySerial = os
  .route({ method: 'GET', path: '/v1/KeysApi/Expiry/{serial}', tags: ['KeysApi'] })
  .input(
    v.object({
      serial: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(v.nullable(v.union([ExpirySchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KeysApiFindSerial = os
  .route({ method: 'GET', path: '/v1/KeysApi/Find/{serial}', tags: ['KeysApi'] })
  .input(
    v.object({
      serial: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(v.nullable(v.union([KeyViewSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApi = os
  .route({ method: 'POST', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
  .input(v.nullable(v.union([ProductCreateModifySchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProductsApi = os
  .route({ method: 'PATCH', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
  .input(v.nullable(v.union([ProductCreateModifySchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiCount = os
  .route({ method: 'POST', path: '/v1/ProductsApi/Count', tags: ['ProductsApi'] })
  .input(v.nullable(v.union([ApiKeySchema])))
  .output(v.nullable(v.union([CountOfSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiFind = os
  .route({ method: 'POST', path: '/v1/ProductsApi/Find', tags: ['ProductsApi'] })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
    }),
  )
  .output(v.nullable(v.union([ProductViewSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiList = os
  .route({ method: 'POST', path: '/v1/ProductsApi/List', tags: ['ProductsApi'] })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
    }),
  )
  .output(v.nullable(v.array(ProductViewSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiSave = os
  .route({
    method: 'POST',
    path: '/v1/ProductsApi/Save',
    tags: ['ProductsApi'],
    successStatus: 201,
  })
  .input(v.nullable(v.union([ProductCreateModifySchema])))
  .output(v.nullable(v.union([ProductViewSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiSerial = os
  .route({
    method: 'POST',
    path: '/v1/ProductsApi/{serial}',
    tags: ['ProductsApi'],
    successStatus: 204,
  })
  .input(
    v.object({
      serial: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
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
    v.object({
      serial: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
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
  .input(v.nullable(v.union([SubscriptionCreateModifySchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SubscriptionsApi = os
  .route({
    method: 'PUT',
    path: '/v1/SubscriptionsApi',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(v.nullable(v.union([SubscriptionCreateModifySchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiCount = os
  .route({ method: 'POST', path: '/v1/SubscriptionsApi/Count', tags: ['SubscriptionsApi'] })
  .input(v.nullable(v.union([ApiCredentialsSchema])))
  .output(v.nullable(v.union([CountOfSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiDisable = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/Disable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(v.nullable(v.union([FindCredentialsSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1SubscriptionsApiDisable = os
  .route({
    method: 'PATCH',
    path: '/v1/SubscriptionsApi/Disable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(v.nullable(v.union([FindCredentialsSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiEnable = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/Enable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(v.nullable(v.union([FindCredentialsSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1SubscriptionsApiEnable = os
  .route({
    method: 'PATCH',
    path: '/v1/SubscriptionsApi/Enable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(v.nullable(v.union([FindCredentialsSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiFind = os
  .route({ method: 'POST', path: '/v1/SubscriptionsApi/Find', tags: ['SubscriptionsApi'] })
  .input(v.nullable(v.union([FindCredentialsSchema])))
  .output(v.nullable(v.union([SubscriptionViewSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiList = os
  .route({ method: 'POST', path: '/v1/SubscriptionsApi/List', tags: ['SubscriptionsApi'] })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
    }),
  )
  .output(v.nullable(v.array(SubscriptionViewSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiSave = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/Save',
    tags: ['SubscriptionsApi'],
    successStatus: 201,
  })
  .input(v.nullable(v.union([SubscriptionCreateModifySchema])))
  .output(v.nullable(v.union([KeyViewSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiSerial = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/{serial}',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(
    v.object({
      serial: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      keep: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    v.object({
      serial: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      keep: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
