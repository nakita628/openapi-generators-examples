import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      merchantId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      boardingRequestToken: type('string').describe('The boardingToken request token.'),
      'subMerchantData?': SubMerchantDataSchema,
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
    type({
      merchantId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'statuses?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      merchantId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      installationId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      merchantId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      storeId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      boardingRequestToken: type('string').describe('The boardingToken request token.'),
      'subMerchantData?': SubMerchantDataSchema,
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
    type({
      merchantId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      storeId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'statuses?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(PaymentsAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
