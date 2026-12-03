import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CustomerVaultPaymentTokensResponseSchema,
  PaymentTokenRequestSchema,
  PaymentTokenResponseSchema,
  SetupTokenRequestSchema,
  SetupTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3VaultPaymentTokens: t.procedure
    .input(
      v.object({
        customer_id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-zA-Z_-]+$/),
          v.minCodePoints(7),
          v.maxCodePoints(36),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), 5),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 1),
        total_required: v.optional(v.boolean(), false),
      }),
    )
    .output(CustomerVaultPaymentTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3VaultPaymentTokens: t.procedure
    .input(PaymentTokenRequestSchema)
    .output(PaymentTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VaultPaymentTokensId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-zA-Z_-]+$/),
          v.minCodePoints(7),
          v.maxCodePoints(36),
        ),
      }),
    )
    .output(PaymentTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3VaultPaymentTokensId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-zA-Z_-]+$/),
          v.minCodePoints(7),
          v.maxCodePoints(36),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3VaultSetupTokens: t.procedure
    .input(SetupTokenRequestSchema)
    .output(SetupTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VaultSetupTokensId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-zA-Z_-]+$/),
          v.minCodePoints(7),
          v.maxCodePoints(36),
        ),
      }),
    )
    .output(SetupTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
