import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListBalanceTransfersResponseSchema,
  ListCreditTransfersResponseSchema,
  SubaccountCreateResponseSchema,
  SubaccountResponseSchema,
  SubaccountsAllResponseSchema,
  TransferBalanceResponseSchema,
  TransferCreditResponseSchema,
  TransferNumberResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getApiKeyBalanceTransfers: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        subaccount: z.string().exactOptional(),
      }),
    )
    .output(ListBalanceTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyBalanceTransfers: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        amount: z.number().meta({ examples: ['123.45'] }),
        from: z.string().meta({ examples: ['7c9738e6'] }),
        reference: z
          .string()
          .meta({ examples: ['This gets added to the audit log'] })
          .exactOptional(),
        to: z.string().meta({ examples: ['ad6dc56f'] }),
      }),
    )
    .output(TransferBalanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyCreditTransfers: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        subaccount: z.string().exactOptional(),
      }),
    )
    .output(ListCreditTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyCreditTransfers: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        amount: z.number().meta({ examples: ['123.45'] }),
        from: z.string().meta({ examples: ['7c9738e6'] }),
        reference: z
          .string()
          .meta({ examples: ['This gets added to the audit log'] })
          .exactOptional(),
        to: z.string().meta({ examples: ['ad6dc56f'] }),
      }),
    )
    .output(TransferCreditResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySubaccounts: t.procedure
    .input(z.object({ api_key: z.string() }))
    .output(SubaccountsAllResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeySubaccounts: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        name: z
          .string()
          .max(80)
          .meta({ examples: ['Subaccount department A'] }),
        secret: z
          .string()
          .meta({ examples: ['Password123'] })
          .exactOptional(),
        use_primary_account_balance: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(SubaccountCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySubaccountsSubaccountKey: t.procedure
    .input(z.object({ api_key: z.string(), subaccount_key: z.string() }))
    .output(SubaccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeySubaccountsSubaccountKey: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        subaccount_key: z.string(),
        name: z
          .string()
          .meta({ examples: ['Subaccount department B'] })
          .exactOptional(),
        suspended: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        use_primary_account_balance: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(SubaccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyTransferNumber: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        country: z
          .string()
          .meta({ examples: ['GB'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['7c9738e6'] })
          .exactOptional(),
        number: z
          .number()
          .meta({ examples: ['23507703696'] })
          .exactOptional(),
        to: z
          .string()
          .meta({ examples: ['ad6dc56f'] })
          .exactOptional(),
      }),
    )
    .output(TransferNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
