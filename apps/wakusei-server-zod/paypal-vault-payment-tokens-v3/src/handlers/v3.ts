import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      customer_id: z
        .string()
        .regex(/^[0-9a-zA-Z_-]+$/)
        .min(7)
        .max(36),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(5),
        )
        .default(5)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10),
        )
        .default(1)
        .exactOptional(),
      total_required: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[0-9a-zA-Z_-]+$/)
        .min(7)
        .max(36),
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
    z.object({
      id: z
        .string()
        .regex(/^[0-9a-zA-Z_-]+$/)
        .min(7)
        .max(36),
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
    z.object({
      id: z
        .string()
        .regex(/^[0-9a-zA-Z_-]+$/)
        .min(7)
        .max(36),
    }),
  )
  .output(SetupTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
