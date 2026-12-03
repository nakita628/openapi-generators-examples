import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BoardingTokenResponseSchema,
  PaymentsAppResponseSchema,
  SubMerchantDataSchema,
} from '../components'

export const postMerchantsMerchantIdGeneratePaymentsAppBoardingToken = os
  .route({
    method: 'POST',
    path: '/merchants/{merchantId}/generatePaymentsAppBoardingToken',
    tags: ['Payments App'],
    summary: 'Create a boarding token - merchant level',
    description:
      'Creates a boarding token used to authenticate the installation of a Payments App instance on a device. The boarding token is created for the `boardingRequestToken` of the Payments App for the merchant account identified in the path. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      merchantId: v.pipe(v.string(), v.minCodePoints(1)),
      boardingRequestToken: v.pipe(v.string(), v.description('The boardingToken request token.')),
      subMerchantData: v.optional(SubMerchantDataSchema),
    }),
  )
  .output(BoardingTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMerchantsMerchantIdPaymentsApps = os
  .route({
    method: 'GET',
    path: '/merchants/{merchantId}/paymentsApps',
    tags: ['Payments App'],
    summary: 'Get a list of Payments Apps - merchant level',
    description:
      'Returns the list of Payments App instances for the merchant account identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      merchantId: v.pipe(v.string(), v.minCodePoints(1)),
      statuses: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
    }),
  )
  .output(PaymentsAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMerchantsMerchantIdPaymentsAppsInstallationIdRevoke = os
  .route({
    method: 'POST',
    path: '/merchants/{merchantId}/paymentsApps/{installationId}/revoke',
    tags: ['Payments App'],
    summary: 'Revoke Payments App instance authentication',
    description:
      'Revokes the authentication of the Payments App instance for the `installationId` and merchant account identified in the path. This call revokes the authentication of the Payments App instance with the `installationId` identified in the path for both merchant accounts and stores.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      merchantId: v.pipe(v.string(), v.minCodePoints(1)),
      installationId: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingToken = os
  .route({
    method: 'POST',
    path: '/merchants/{merchantId}/stores/{storeId}/generatePaymentsAppBoardingToken',
    tags: ['Payments App'],
    summary: 'Create a boarding token - store level',
    description:
      'Creates a boarding token used to authenticate the installation of a Payments App instance on a device. The boarding token is created for the `boardingRequestToken` of the Payments App for the store identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      merchantId: v.pipe(v.string(), v.minCodePoints(1)),
      storeId: v.pipe(v.string(), v.minCodePoints(1)),
      boardingRequestToken: v.pipe(v.string(), v.description('The boardingToken request token.')),
      subMerchantData: v.optional(SubMerchantDataSchema),
    }),
  )
  .output(BoardingTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMerchantsMerchantIdStoresStoreIdPaymentsApps = os
  .route({
    method: 'GET',
    path: '/merchants/{merchantId}/stores/{storeId}/paymentsApps',
    tags: ['Payments App'],
    summary: 'Get a list of Payments Apps - store level',
    description:
      'Returns the list of Payments App instances for the store identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      merchantId: v.pipe(v.string(), v.minCodePoints(1)),
      storeId: v.pipe(v.string(), v.minCodePoints(1)),
      statuses: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
    }),
  )
  .output(PaymentsAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
