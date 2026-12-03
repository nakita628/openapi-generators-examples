import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountHistoricalBalancesResponseSchema,
  AccountResponseSchema,
  CreateAccountRequestSchema,
  CreatedAccountResponseSchema,
  EvaluateAddressRequestSchema,
  EvaluateAddressResponseSchema,
  UpdateAccountInfoSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      z.object({
        accountId: z.string().exactOptional(),
        container: z.string().exactOptional(),
        include: z.string().exactOptional(),
        providerAccountId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(AccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(CreateAccountRequestSchema)
    .output(CreatedAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsEvaluateAddress: t.procedure
    .input(EvaluateAddressRequestSchema)
    .output(EvaluateAddressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsHistoricalBalances: t.procedure
    .input(
      z.object({
        accountId: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        includeCF: z.boolean().exactOptional(),
        interval: z.string().exactOptional(),
        skip: z.int32().exactOptional(),
        toDate: z.string().exactOptional(),
        top: z.int32().exactOptional(),
      }),
    )
    .output(AccountHistoricalBalancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      z.object({
        accountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include: z.string().exactOptional(),
      }),
    )
    .output(AccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountId: t.procedure
    .input(
      z.object({
        accountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        account: UpdateAccountInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure
    .input(
      z.object({
        accountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
