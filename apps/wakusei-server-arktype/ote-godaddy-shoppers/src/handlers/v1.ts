import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ShopperIdSchema,
  ShopperSchema,
  ShopperStatusSchema,
  SubaccountCreateSchema,
} from '../components'

export const postV1ShoppersSubaccount = os
  .route({
    method: 'POST',
    path: '/v1/shoppers/subaccount',
    tags: ['v1'],
    summary: 'Create a Subaccount owned by the authenticated Reseller',
    successDescription: 'Request was successful',
  })
  .input(SubaccountCreateSchema)
  .output(ShopperIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShoppersShopperId = os
  .route({
    method: 'GET',
    path: '/v1/shoppers/{shopperId}',
    tags: ['v1'],
    summary: 'Get details for the specified Shopper',
    description:
      '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
    successDescription: 'Request was successful',
  })
  .input(
    type({
      shopperId: type('string'),
      'includes?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'customerId'[]"),
      ),
    }),
  )
  .output(ShopperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ShoppersShopperId = os
  .route({
    method: 'POST',
    path: '/v1/shoppers/{shopperId}',
    tags: ['v1'],
    summary: 'Update details for the specified Shopper',
    description:
      '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
    successDescription: 'Request was successful',
  })
  .input(
    type({
      shopperId: type('string'),
      'email?': type('string.email'),
      'externalId?': type('number.integer'),
      'marketId?': type.enumerated(
        'da-DK',
        'de-AT',
        'de-CH',
        'de-DE',
        'el-GR',
        'en-AE',
        'en-AU',
        'en-CA',
        'en-GB',
        'en-HK',
        'en-IE',
        'en-IL',
        'en-IN',
        'en-MY',
        'en-NZ',
        'en-PH',
        'en-PK',
        'en-SG',
        'en-US',
        'en-ZA',
        'es-AR',
        'es-CL',
        'es-CO',
        'es-ES',
        'es-MX',
        'es-PE',
        'es-US',
        'es-VE',
        'fi-FI',
        'fr-BE',
        'fr-CA',
        'fr-CH',
        'fr-FR',
        'hi-IN',
        'id-ID',
        'it-CH',
        'it-IT',
        'ja-JP',
        'ko-KR',
        'mr-IN',
        'nb-NO',
        'nl-BE',
        'nl-NL',
        'pl-PL',
        'pt-BR',
        'pt-PT',
        'ru-RU',
        'sv-SE',
        'ta-IN',
        'th-TH',
        'tr-TR',
        'uk-UA',
        'vi-VN',
        'zh-HK',
        'zh-SG',
        'zh-TW',
      ),
      'nameFirst?': type('string'),
      'nameLast?': type('string'),
    }),
  )
  .output(ShopperIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ShoppersShopperId = os
  .route({
    method: 'DELETE',
    path: '/v1/shoppers/{shopperId}',
    tags: ['v1'],
    summary: 'Request the deletion of a shopper profile',
    description:
      '<strong>Notes:</strong><ul><li>Shopper deletion is not supported in OTE</li><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
    successStatus: 204,
    successDescription: 'Request was successful',
  })
  .input(
    type({
      shopperId: type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
      auditClientIp: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ShoppersShopperIdFactorsPassword = os
  .route({
    method: 'PUT',
    path: '/v1/shoppers/{shopperId}/factors/password',
    tags: ['v1'],
    summary: "Set subaccount's password",
    description:
      '<strong>Notes:</strong><ul><li>Password set is only supported by API Resellers setting subaccount passwords.</li><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
    successDescription: 'Request was successful',
  })
  .input(
    type({
      shopperId: type('string'),
      'secret?': type('string').describe("The secret value used to set a subaccount's password"),
    }),
  )
  .output(ShopperIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShoppersShopperIdStatus = os
  .route({
    method: 'GET',
    path: '/v1/shoppers/{shopperId}/status',
    tags: ['v1'],
    summary: 'Get details for the specified Shopper',
    description:
      '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**. **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
    successDescription: 'Request was successful',
  })
  .input(
    type({
      shopperId: type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
      auditClientIp: type('string'),
    }),
  )
  .output(ShopperStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
