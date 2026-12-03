import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountTypeSchema } from '../components'

const t = initTRPC.create()

export const accountTypesRouter = t.router({
  getAccountTypes: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.object({
        accounttypes: v.array(AccountTypeSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTypesIdAccountType: t.procedure
    .input(
      v.object({
        id_account_type: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(AccountTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
