import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CustomerVaultPaymentTokensResponseSchema,
  PaymentTokenRequestSchema,
  PaymentTokenResponseSchema,
  SetupTokenRequestSchema,
  SetupTokenResponseSchema,
} from '../components'

export const getV3VaultPaymentTokens = os
  .route({
    method: 'GET',
    path: '/v3/vault/payment-tokens',
    tags: ['payment-tokens'],
    summary: 'List all payment tokens',
    description: 'Returns all payment tokens for a customer.',
    successDescription: 'Successful execution.',
  })
  .input(
    v.object({
      customer_id: v.pipe(
        v.string(),
        v.regex(/^[0-9a-zA-Z_-]+$/),
        v.minCodePoints(7),
        v.maxCodePoints(36),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      total_required: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(CustomerVaultPaymentTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3VaultPaymentTokens = os
  .route({
    method: 'POST',
    path: '/v3/vault/payment-tokens',
    tags: ['payment-tokens'],
    summary: 'Create payment token for a given payment source',
    description:
      'Creates a Payment Token from the given payment source and adds it to the Vault of the associated customer.',
    successDescription: 'Idempotent response for a successful creation of payment token.',
  })
  .input(PaymentTokenRequestSchema)
  .output(PaymentTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3VaultPaymentTokensId = os
  .route({
    method: 'GET',
    path: '/v3/vault/payment-tokens/{id}',
    tags: ['payment-tokens'],
    summary: 'Retrieve a payment token',
    description:
      'Returns a readable representation of vaulted payment source associated with the payment token id.',
    successDescription: 'Successful execution.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(7), v.maxCodePoints(36)),
    }),
  )
  .output(PaymentTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3VaultPaymentTokensId = os
  .route({
    method: 'DELETE',
    path: '/v3/vault/payment-tokens/{id}',
    tags: ['payment-tokens'],
    summary: 'Delete payment token',
    description: 'Delete the payment token associated with the payment token id.',
    successStatus: 204,
    successDescription:
      'The server has successfully executed the method, but there is no entity body to return.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(7), v.maxCodePoints(36)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3VaultSetupTokens = os
  .route({
    method: 'POST',
    path: '/v3/vault/setup-tokens',
    tags: ['setup-tokens'],
    summary: 'Create a setup token',
    description:
      'Creates a Setup Token from the given payment source and adds it to the Vault of the associated customer.',
    successDescription: 'Idempotent response for a successful creation of setup token.',
  })
  .input(SetupTokenRequestSchema)
  .output(SetupTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3VaultSetupTokensId = os
  .route({
    method: 'GET',
    path: '/v3/vault/setup-tokens/{id}',
    tags: ['setup-tokens'],
    summary: 'Retrieve a setup token',
    description:
      'Returns a readable representation of temporarily vaulted payment source associated with the setup token id.',
    successDescription:
      'Found requested setup-token, returned a payment method associated with the token.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(7), v.maxCodePoints(36)),
    }),
  )
  .output(SetupTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
