import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BankAccountListSchema, BankAccountSchema, CurrencySchema } from '../components'

const t = initTRPC.create()

export const bankAccountsRouter = t.router({
  getBankAccounts: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        per_page: z.int().min(1).max(100).default(25).exactOptional(),
      }),
    )
    .output(BankAccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankAccounts: t.procedure
    .input(BankAccountSchema)
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankAccountsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(BankAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankAccountsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        account_number: z.string(),
        account_number_iban: z.string().exactOptional(),
        currency: CurrencySchema,
        name: z.string(),
        need_qr: z.boolean().default(false).exactOptional(),
        swift: z.string().exactOptional(),
      }),
    )
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBankAccountsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
