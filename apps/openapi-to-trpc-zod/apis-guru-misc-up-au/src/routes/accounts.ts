import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountTypeEnumSchema,
  GetAccountResponseSchema,
  ListAccountsResponseSchema,
  ListTransactionsResponseSchema,
  OwnershipTypeEnumSchema,
  TransactionStatusEnumSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      z.object({
        'page[size]': z.int().exactOptional(),
        'filter[accountType]': AccountTypeEnumSchema.exactOptional(),
        'filter[ownershipType]': OwnershipTypeEnumSchema.exactOptional(),
      }),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdTransactions: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        'page[size]': z.int().exactOptional(),
        'filter[status]': TransactionStatusEnumSchema.exactOptional(),
        'filter[since]': z.iso.datetime({ offset: true }).exactOptional(),
        'filter[until]': z.iso.datetime({ offset: true }).exactOptional(),
        'filter[category]': z.string().exactOptional(),
        'filter[tag]': z.string().exactOptional(),
      }),
    )
    .output(ListTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
