import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1KeysApiCurrentSerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Current/{serial}', tags: ['KeysApi'] })
    .input(z.object({ serial: z.guid() }))
    .output(z.xor([CurrentKeySchema]).nullable()),
  getV1KeysApiCustomSerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Custom/{serial}', tags: ['KeysApi'] })
    .input(z.object({ serial: z.guid() })),
  getV1KeysApiExpirySerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Expiry/{serial}', tags: ['KeysApi'] })
    .input(z.object({ serial: z.guid() }))
    .output(z.xor([ExpirySchema]).nullable()),
  getV1KeysApiFindSerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Find/{serial}', tags: ['KeysApi'] })
    .input(z.object({ serial: z.guid() }))
    .output(z.xor([KeyViewSchema]).nullable()),
  postV1ProductsApi: oc
    .route({ method: 'POST', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
    .input(z.xor([ProductCreateModifySchema]).nullable()),
  patchV1ProductsApi: oc
    .route({ method: 'PATCH', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
    .input(z.xor([ProductCreateModifySchema]).nullable()),
  postV1ProductsApiCount: oc
    .route({ method: 'POST', path: '/v1/ProductsApi/Count', tags: ['ProductsApi'] })
    .input(z.xor([ApiKeySchema]).nullable())
    .output(z.xor([CountOfSchema]).nullable()),
  postV1ProductsApiFind: oc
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
    .output(z.xor([ProductViewSchema]).nullable()),
  postV1ProductsApiList: oc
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
    .output(z.array(ProductViewSchema).nullable()),
  postV1ProductsApiSave: oc
    .route({
      method: 'POST',
      path: '/v1/ProductsApi/Save',
      tags: ['ProductsApi'],
      successStatus: 201,
    })
    .input(z.xor([ProductCreateModifySchema]).nullable())
    .output(z.xor([ProductViewSchema]).nullable()),
  postV1ProductsApiSerial: oc
    .route({
      method: 'POST',
      path: '/v1/ProductsApi/{serial}',
      tags: ['ProductsApi'],
      successStatus: 204,
    })
    .input(z.object({ serial: z.guid() })),
  deleteV1ProductsApiSerial: oc
    .route({
      method: 'DELETE',
      path: '/v1/ProductsApi/{serial}',
      tags: ['ProductsApi'],
      successStatus: 204,
    })
    .input(z.object({ serial: z.guid() })),
  postV1SubscriptionsApi: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(z.xor([SubscriptionCreateModifySchema]).nullable()),
  putV1SubscriptionsApi: oc
    .route({
      method: 'PUT',
      path: '/v1/SubscriptionsApi',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(z.xor([SubscriptionCreateModifySchema]).nullable()),
  postV1SubscriptionsApiCount: oc
    .route({ method: 'POST', path: '/v1/SubscriptionsApi/Count', tags: ['SubscriptionsApi'] })
    .input(z.xor([ApiCredentialsSchema]).nullable())
    .output(z.xor([CountOfSchema]).nullable()),
  postV1SubscriptionsApiDisable: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi/Disable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(z.xor([FindCredentialsSchema]).nullable()),
  patchV1SubscriptionsApiDisable: oc
    .route({
      method: 'PATCH',
      path: '/v1/SubscriptionsApi/Disable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(z.xor([FindCredentialsSchema]).nullable()),
  postV1SubscriptionsApiEnable: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi/Enable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(z.xor([FindCredentialsSchema]).nullable()),
  patchV1SubscriptionsApiEnable: oc
    .route({
      method: 'PATCH',
      path: '/v1/SubscriptionsApi/Enable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(z.xor([FindCredentialsSchema]).nullable()),
  postV1SubscriptionsApiFind: oc
    .route({ method: 'POST', path: '/v1/SubscriptionsApi/Find', tags: ['SubscriptionsApi'] })
    .input(z.xor([FindCredentialsSchema]).nullable())
    .output(z.xor([SubscriptionViewSchema]).nullable()),
  postV1SubscriptionsApiList: oc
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
    .output(z.array(SubscriptionViewSchema).nullable()),
  postV1SubscriptionsApiSave: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi/Save',
      tags: ['SubscriptionsApi'],
      successStatus: 201,
    })
    .input(z.xor([SubscriptionCreateModifySchema]).nullable())
    .output(z.xor([KeyViewSchema]).nullable()),
  postV1SubscriptionsApiSerial: oc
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
    ),
  deleteV1SubscriptionsApiSerial: oc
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
    ),
}
