import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BankAccountCreatePlainSchema,
  BankAccountCreateTokenSchema,
  BankAccountSchema,
  ContactObjectSchema,
  ResourceCustomFieldsSchema,
} from '../components'

const t = initTRPC.create()

export const bankAccountsRouter = t.router({
  getBankAccounts: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        filter: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(z.array(BankAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankAccounts: t.procedure
    .input(z.xor([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]))
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankAccountsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(BankAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankAccountsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        body: z.xor([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
      }),
    )
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBankAccountsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        accountType: z
          .enum(['checking', 'savings', 'other'])
          .meta({ description: "Bank's account type." })
          .exactOptional(),
        bankName: z.string().meta({ description: "Bank's name." }).exactOptional(),
        billingAddress: ContactObjectSchema.meta({
          description: 'The billing address.',
        }).exactOptional(),
        customFields: ResourceCustomFieldsSchema.exactOptional(),
      }),
    )
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankAccountsIdDeactivation: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
