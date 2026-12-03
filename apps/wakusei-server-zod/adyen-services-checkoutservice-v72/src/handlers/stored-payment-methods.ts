import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListStoredPaymentMethodsResponseSchema,
  StoredPaymentMethodRequestSchema,
  StoredPaymentMethodResourceSchema,
} from '../components'

export const getStoredPaymentMethods = os
  .route({
    method: 'GET',
    path: '/storedPaymentMethods',
    tags: ['Recurring'],
    summary: 'Get tokens for stored payment details',
    description:
      "Lists the tokens for stored payment details for the shopper identified in the path, if there are any available. The token ID can be used with payment requests for the shopper's payment. A summary of the stored details is included.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      shopperReference: z.string().exactOptional(),
      merchantAccount: z.string().exactOptional(),
    }),
  )
  .output(ListStoredPaymentMethodsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoredPaymentMethods = os
  .route({
    method: 'POST',
    path: '/storedPaymentMethods',
    tags: ['Recurring'],
    summary: 'Create a token to store payment details',
    description:
      "Creates a token to store the shopper's payment details. This token can be used for the shopper's future payments.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details",
    successStatus: 201,
    successDescription:
      'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
  })
  .input(StoredPaymentMethodRequestSchema)
  .output(StoredPaymentMethodResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStoredPaymentMethodsStoredPaymentMethodId = os
  .route({
    method: 'DELETE',
    path: '/storedPaymentMethods/{storedPaymentMethodId}',
    tags: ['Recurring'],
    summary: 'Delete a token for stored payment details',
    description:
      'Deletes the token identified in the path. The token can no longer be used with payment requests.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details',
    successStatus: 204,
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(
    z.object({
      storedPaymentMethodId: z.string(),
      shopperReference: z.string(),
      merchantAccount: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
