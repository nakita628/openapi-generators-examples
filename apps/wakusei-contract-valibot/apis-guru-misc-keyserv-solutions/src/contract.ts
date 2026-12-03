import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1KeysApiCurrentSerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Current/{serial}', tags: ['KeysApi'] })
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.nullable(v.union([CurrentKeySchema]))),
  getV1KeysApiCustomSerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Custom/{serial}', tags: ['KeysApi'] })
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV1KeysApiExpirySerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Expiry/{serial}', tags: ['KeysApi'] })
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.nullable(v.union([ExpirySchema]))),
  getV1KeysApiFindSerial: oc
    .route({ method: 'GET', path: '/v1/KeysApi/Find/{serial}', tags: ['KeysApi'] })
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.nullable(v.union([KeyViewSchema]))),
  postV1ProductsApi: oc
    .route({ method: 'POST', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
    .input(v.nullable(v.union([ProductCreateModifySchema]))),
  patchV1ProductsApi: oc
    .route({ method: 'PATCH', path: '/v1/ProductsApi', tags: ['ProductsApi'], successStatus: 204 })
    .input(v.nullable(v.union([ProductCreateModifySchema]))),
  postV1ProductsApiCount: oc
    .route({ method: 'POST', path: '/v1/ProductsApi/Count', tags: ['ProductsApi'] })
    .input(v.nullable(v.union([ApiKeySchema])))
    .output(v.nullable(v.union([CountOfSchema]))),
  postV1ProductsApiFind: oc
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
    .output(v.nullable(v.union([ProductViewSchema]))),
  postV1ProductsApiList: oc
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
    .output(v.nullable(v.array(ProductViewSchema))),
  postV1ProductsApiSave: oc
    .route({
      method: 'POST',
      path: '/v1/ProductsApi/Save',
      tags: ['ProductsApi'],
      successStatus: 201,
    })
    .input(v.nullable(v.union([ProductCreateModifySchema])))
    .output(v.nullable(v.union([ProductViewSchema]))),
  postV1ProductsApiSerial: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .input(v.nullable(v.union([SubscriptionCreateModifySchema]))),
  putV1SubscriptionsApi: oc
    .route({
      method: 'PUT',
      path: '/v1/SubscriptionsApi',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(v.nullable(v.union([SubscriptionCreateModifySchema]))),
  postV1SubscriptionsApiCount: oc
    .route({ method: 'POST', path: '/v1/SubscriptionsApi/Count', tags: ['SubscriptionsApi'] })
    .input(v.nullable(v.union([ApiCredentialsSchema])))
    .output(v.nullable(v.union([CountOfSchema]))),
  postV1SubscriptionsApiDisable: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi/Disable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(v.nullable(v.union([FindCredentialsSchema]))),
  patchV1SubscriptionsApiDisable: oc
    .route({
      method: 'PATCH',
      path: '/v1/SubscriptionsApi/Disable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(v.nullable(v.union([FindCredentialsSchema]))),
  postV1SubscriptionsApiEnable: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi/Enable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(v.nullable(v.union([FindCredentialsSchema]))),
  patchV1SubscriptionsApiEnable: oc
    .route({
      method: 'PATCH',
      path: '/v1/SubscriptionsApi/Enable',
      tags: ['SubscriptionsApi'],
      successStatus: 204,
    })
    .input(v.nullable(v.union([FindCredentialsSchema]))),
  postV1SubscriptionsApiFind: oc
    .route({ method: 'POST', path: '/v1/SubscriptionsApi/Find', tags: ['SubscriptionsApi'] })
    .input(v.nullable(v.union([FindCredentialsSchema])))
    .output(v.nullable(v.union([SubscriptionViewSchema]))),
  postV1SubscriptionsApiList: oc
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
    .output(v.nullable(v.array(SubscriptionViewSchema))),
  postV1SubscriptionsApiSave: oc
    .route({
      method: 'POST',
      path: '/v1/SubscriptionsApi/Save',
      tags: ['SubscriptionsApi'],
      successStatus: 201,
    })
    .input(v.nullable(v.union([SubscriptionCreateModifySchema])))
    .output(v.nullable(v.union([KeyViewSchema]))),
  postV1SubscriptionsApiSerial: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    ),
  deleteV1SubscriptionsApiSerial: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    ),
}
