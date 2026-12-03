import * as v from 'valibot'

export const _401ResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.metadata({ examples: ["Request header 'Authorization' missing / Invalid Token"] }),
    ),
    title: v.pipe(v.string(), v.metadata({ examples: ['Unauthorised'] })),
  }),
)

export type _401ResponseSchema = v.InferOutput<typeof _401ResponseSchema>

export const _403ResponseSchema = v.partial(
  v.object({
    title: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Wrong authentication - You are not authorised to access this resource'],
      }),
    ),
  }),
)

export type _403ResponseSchema = v.InferOutput<typeof _403ResponseSchema>

export const AccountResponseSchema = v.object({
  access_token: v.optional(
    v.pipe(
      v.string(),
      v.description('The provider access token (only for `messenger`)'),
      v.metadata({ examples: ['accessToken'] }),
    ),
  ),
  api_key: v.pipe(
    v.string(),
    v.description('The external api key for this account'),
    v.metadata({ examples: ['abcd1234'] }),
  ),
  applications: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The array of associated application ids'),
      v.metadata({ examples: [['applicationId']] }),
    ),
  ),
  external_id: v.pipe(
    v.string(),
    v.description('The external identifier for this account'),
    v.metadata({ examples: ['12345678'] }),
  ),
  name: v.optional(
    v.pipe(v.string(), v.description('The account name'), v.metadata({ examples: ['name'] })),
  ),
  provider: v.pipe(
    v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
    v.description('The provider (will be one of `messenger, viber_service_msg, whatsapp`).'),
    v.metadata({ examples: ['messenger'] }),
  ),
})

export type AccountResponseSchema = v.InferOutput<typeof AccountResponseSchema>

export const MessengerAccountResponseSchema = v.object({
  access_token: v.pipe(
    v.string(),
    v.description('The provider access token'),
    v.metadata({ examples: ['myAccessToken'] }),
  ),
  api_key: v.pipe(
    v.string(),
    v.description('The external api key for this account'),
    v.metadata({ examples: ['abcd1234'] }),
  ),
  applications: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The array of associated application ids'),
      v.metadata({ examples: [['optionalApplicationId']] }),
    ),
  ),
  external_id: v.pipe(
    v.string(),
    v.description('The external identifier for this account'),
    v.metadata({ examples: ['12345678'] }),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The account name'),
      v.metadata({ examples: ['optionalName'] }),
    ),
  ),
  provider: v.pipe(
    v.string(),
    v.description('The provider (will be `messenger`).'),
    v.metadata({ examples: ['messenger'] }),
  ),
})

export type MessengerAccountResponseSchema = v.InferOutput<typeof MessengerAccountResponseSchema>

export const VSMAccountResponseSchema = v.object({
  api_key: v.pipe(
    v.string(),
    v.description('The external api key for this account'),
    v.metadata({ examples: ['abcd1234'] }),
  ),
  applications: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The array of associated application ids'),
      v.metadata({ examples: [['optionalApplicationId']] }),
    ),
  ),
  external_id: v.pipe(
    v.string(),
    v.description('The external identifier for this account'),
    v.metadata({ examples: ['12345678'] }),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The account name'),
      v.metadata({ examples: ['optionalName'] }),
    ),
  ),
  provider: v.pipe(
    v.string(),
    v.description('The provider (will be `viber_service_msg`).'),
    v.metadata({ examples: ['viber_service_msg'] }),
  ),
})

export type VSMAccountResponseSchema = v.InferOutput<typeof VSMAccountResponseSchema>

export const WAAccountResponseSchema = v.object({
  api_key: v.pipe(
    v.string(),
    v.description('The external api key for this account'),
    v.metadata({ examples: ['abcd1234'] }),
  ),
  applications: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The array of associated application ids'),
      v.metadata({ examples: [['optionalApplicationId']] }),
    ),
  ),
  external_id: v.pipe(
    v.string(),
    v.description('The external identifier for this account'),
    v.metadata({ examples: ['12345678'] }),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The account name'),
      v.metadata({ examples: ['optionalName'] }),
    ),
  ),
  provider: v.pipe(
    v.string(),
    v.description('The provider (will be `whatsapp`).'),
    v.metadata({ examples: ['whatsapp'] }),
  ),
})

export type WAAccountResponseSchema = v.InferOutput<typeof WAAccountResponseSchema>

export const GetAllAccountResponseSchema = v.intersect([
  MessengerAccountResponseSchema,
  VSMAccountResponseSchema,
  WAAccountResponseSchema,
])

export type GetAllAccountResponseSchema = v.InferOutput<typeof GetAllAccountResponseSchema>
