import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ serial: z.guid() }))
  .output(z.xor([CurrentKeySchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KeysApiCustomSerial = os
  .route({ method: 'GET', path: '/v1/KeysApi/Custom/{serial}', tags: ['KeysApi'] })
  .input(z.object({ serial: z.guid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KeysApiExpirySerial = os
  .route({ method: 'GET', path: '/v1/KeysApi/Expiry/{serial}', tags: ['KeysApi'] })
  .input(z.object({ serial: z.guid() }))
  .output(z.xor([ExpirySchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KeysApiFindSerial = os
  .route({ method: 'GET', path: '/v1/KeysApi/Find/{serial}', tags: ['KeysApi'] })
  .input(z.object({ serial: z.guid() }))
  .output(z.xor([KeyViewSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApi = os
  .route({ method: 'POST', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
  .input(z.xor([ProductCreateModifySchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProductsApi = os
  .route({ method: 'PATCH', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
  .input(z.xor([ProductCreateModifySchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiCount = os
  .route({ method: 'POST', path: '/v1/ProductsApi/Count', tags: ['ProductsApi'] })
  .input(z.xor([ApiKeySchema]).nullable())
  .output(z.xor([CountOfSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiFind = os
  .route({ method: 'POST', path: '/v1/ProductsApi/Find', tags: ['ProductsApi'] })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(z.xor([ProductViewSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiList = os
  .route({ method: 'POST', path: '/v1/ProductsApi/List', tags: ['ProductsApi'] })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ProductViewSchema).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiSave = os
  .route({
    method: 'POST',
    path: '/v1/ProductsApi/Save',
    tags: ['ProductsApi'],
    successStatus: 201,
  })
  .input(z.xor([ProductCreateModifySchema]).nullable())
  .output(z.xor([ProductViewSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsApiSerial = os
  .route({
    method: 'POST',
    path: '/v1/ProductsApi/{serial}',
    tags: ['ProductsApi'],
    successStatus: 204,
  })
  .input(z.object({ serial: z.guid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsApiSerial = os
  .route({
    method: 'DELETE',
    path: '/v1/ProductsApi/{serial}',
    tags: ['ProductsApi'],
    successStatus: 204,
  })
  .input(z.object({ serial: z.guid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApi = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(z.xor([SubscriptionCreateModifySchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SubscriptionsApi = os
  .route({
    method: 'PUT',
    path: '/v1/SubscriptionsApi',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(z.xor([SubscriptionCreateModifySchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiCount = os
  .route({ method: 'POST', path: '/v1/SubscriptionsApi/Count', tags: ['SubscriptionsApi'] })
  .input(z.xor([ApiCredentialsSchema]).nullable())
  .output(z.xor([CountOfSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiDisable = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/Disable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(z.xor([FindCredentialsSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1SubscriptionsApiDisable = os
  .route({
    method: 'PATCH',
    path: '/v1/SubscriptionsApi/Disable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(z.xor([FindCredentialsSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiEnable = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/Enable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(z.xor([FindCredentialsSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1SubscriptionsApiEnable = os
  .route({
    method: 'PATCH',
    path: '/v1/SubscriptionsApi/Enable',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(z.xor([FindCredentialsSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiFind = os
  .route({ method: 'POST', path: '/v1/SubscriptionsApi/Find', tags: ['SubscriptionsApi'] })
  .input(z.xor([FindCredentialsSchema]).nullable())
  .output(z.xor([SubscriptionViewSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiList = os
  .route({ method: 'POST', path: '/v1/SubscriptionsApi/List', tags: ['SubscriptionsApi'] })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SubscriptionViewSchema).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiSave = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/Save',
    tags: ['SubscriptionsApi'],
    successStatus: 201,
  })
  .input(z.xor([SubscriptionCreateModifySchema]).nullable())
  .output(z.xor([KeyViewSchema]).nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsApiSerial = os
  .route({
    method: 'POST',
    path: '/v1/SubscriptionsApi/{serial}',
    tags: ['SubscriptionsApi'],
    successStatus: 204,
  })
  .input(
    z.object({
      serial: z.guid(),
      keep: z.preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable()),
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
    z.object({
      serial: z.guid(),
      keep: z.preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
