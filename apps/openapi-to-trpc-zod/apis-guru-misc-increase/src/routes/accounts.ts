import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountListSchema, AccountSchema, CreateAnAccountParametersSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        entity_id: z
          .string()
          .meta({ description: 'Filter Accounts for those belonging to the specified Entity.' })
          .exactOptional(),
        status: z
          .enum(['open', 'closed'])
          .meta({ description: 'Filter Accounts for those with the specified status.' })
          .exactOptional(),
      }),
    )
    .output(AccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(CreateAnAccountParametersSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      z.object({
        account_id: z.string().meta({ description: 'The identifier of the Account to retrieve.' }),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountId: t.procedure
    .input(
      z.object({
        account_id: z.string().meta({ description: 'The identifier of the Account to update.' }),
        name: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The new name of the Account.' })
          .exactOptional(),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdClose: t.procedure
    .input(
      z.object({
        account_id: z.string().meta({ description: 'The identifier of the Account to close.' }),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
