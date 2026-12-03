import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        api_key: v.string(),
        start_date: v.string(),
        end_date: v.optional(v.string()),
        subaccount: v.optional(v.string()),
      }),
    )
    .output(ListBalanceTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyBalanceTransfers: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        amount: v.pipe(v.number(), v.metadata({ examples: ['123.45'] })),
        from: v.pipe(v.string(), v.metadata({ examples: ['7c9738e6'] })),
        reference: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['This gets added to the audit log'] })),
        ),
        to: v.pipe(v.string(), v.metadata({ examples: ['ad6dc56f'] })),
      }),
    )
    .output(TransferBalanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyCreditTransfers: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        start_date: v.string(),
        end_date: v.optional(v.string()),
        subaccount: v.optional(v.string()),
      }),
    )
    .output(ListCreditTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyCreditTransfers: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        amount: v.pipe(v.number(), v.metadata({ examples: ['123.45'] })),
        from: v.pipe(v.string(), v.metadata({ examples: ['7c9738e6'] })),
        reference: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['This gets added to the audit log'] })),
        ),
        to: v.pipe(v.string(), v.metadata({ examples: ['ad6dc56f'] })),
      }),
    )
    .output(TransferCreditResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySubaccounts: t.procedure
    .input(v.object({ api_key: v.string() }))
    .output(SubaccountsAllResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeySubaccounts: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.metadata({ examples: ['Subaccount department A'] }),
        ),
        secret: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Password123'] }))),
        use_primary_account_balance: v.pipe(
          v.optional(v.boolean(), true),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(SubaccountCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySubaccountsSubaccountKey: t.procedure
    .input(v.object({ api_key: v.string(), subaccount_key: v.string() }))
    .output(SubaccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeySubaccountsSubaccountKey: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        subaccount_key: v.string(),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Subaccount department B'] }))),
        suspended: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        use_primary_account_balance: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
      }),
    )
    .output(SubaccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyTransferNumber: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['GB'] }))),
        from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['7c9738e6'] }))),
        number: v.optional(v.pipe(v.number(), v.metadata({ examples: ['23507703696'] }))),
        to: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ad6dc56f'] }))),
      }),
    )
    .output(TransferNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
