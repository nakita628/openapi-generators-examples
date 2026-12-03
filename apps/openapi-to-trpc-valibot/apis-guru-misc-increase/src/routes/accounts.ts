import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountListSchema, AccountSchema, CreateAnAccountParametersSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
          entity_id: v.pipe(
            v.string(),
            v.description('Filter Accounts for those belonging to the specified Entity.'),
          ),
          status: v.pipe(
            v.picklist(['open', 'closed']),
            v.description('Filter Accounts for those with the specified status.'),
          ),
        }),
      ),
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
      v.object({
        account_id: v.pipe(v.string(), v.description('The identifier of the Account to retrieve.')),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.string(), v.description('The identifier of the Account to update.')),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The new name of the Account.'),
          ),
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdClose: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.string(), v.description('The identifier of the Account to close.')),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
