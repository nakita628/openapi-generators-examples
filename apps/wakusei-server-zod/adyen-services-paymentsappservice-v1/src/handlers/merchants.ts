import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      merchantId: z.string().min(1),
      boardingRequestToken: z.string().meta({ description: 'The boardingToken request token.' }),
      subMerchantData: SubMerchantDataSchema.exactOptional(),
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
    z.object({
      merchantId: z.string().min(1),
      statuses: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().max(100),
        )
        .default(10)
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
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
  .input(z.object({ merchantId: z.string().min(1), installationId: z.string().min(1) }))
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
    z.object({
      merchantId: z.string().min(1),
      storeId: z.string().min(1),
      boardingRequestToken: z.string().meta({ description: 'The boardingToken request token.' }),
      subMerchantData: SubMerchantDataSchema.exactOptional(),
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
    z.object({
      merchantId: z.string().min(1),
      storeId: z.string().min(1),
      statuses: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().max(100),
        )
        .default(10)
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  )
  .output(PaymentsAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
