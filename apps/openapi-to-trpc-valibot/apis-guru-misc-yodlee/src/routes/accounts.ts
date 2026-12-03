import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          accountId: v.string(),
          container: v.string(),
          include: v.string(),
          providerAccountId: v.string(),
          requestId: v.string(),
          status: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          accountId: v.string(),
          fromDate: v.string(),
          includeCF: v.boolean(),
          interval: v.string(),
          skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          toDate: v.string(),
          top: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(AccountHistoricalBalancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
      }),
    )
    .output(AccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        account: UpdateAccountInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
