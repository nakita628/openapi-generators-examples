import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          q: v.string(),
          sort: v.array(v.string()),
          filter: v.string(),
          expand: v.string(),
        }),
      ),
    )
    .output(v.array(BankAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankAccounts: t.procedure
    .input(v.union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]))
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankAccountsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(BankAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        body: v.union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
      }),
    )
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBankAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        accountType: v.optional(
          v.pipe(
            v.picklist(['checking', 'savings', 'other']),
            v.description("Bank's account type."),
          ),
        ),
        bankName: v.optional(v.pipe(v.string(), v.description("Bank's name."))),
        billingAddress: v.optional(
          v.pipe(ContactObjectSchema, v.description('The billing address.')),
        ),
        customFields: v.optional(ResourceCustomFieldsSchema),
      }),
    )
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankAccountsIdDeactivation: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
