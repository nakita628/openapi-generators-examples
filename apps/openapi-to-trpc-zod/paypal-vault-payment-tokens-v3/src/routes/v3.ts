import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        customer_id: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .min(7)
          .max(36),
        page_size: z.int().min(1).max(5).default(5).exactOptional(),
        page: z.int().min(1).max(10).default(1).exactOptional(),
        total_required: z.boolean().default(false).exactOptional(),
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
      z.object({
        id: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .min(7)
          .max(36),
      }),
    )
    .output(PaymentTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3VaultPaymentTokensId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .min(7)
          .max(36),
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
      z.object({
        id: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .min(7)
          .max(36),
      }),
    )
    .output(SetupTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
