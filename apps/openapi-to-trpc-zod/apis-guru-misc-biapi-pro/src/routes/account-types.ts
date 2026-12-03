import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountTypeSchema } from '../components'

const t = initTRPC.create()

export const accountTypesRouter = t.router({
  getAccountTypes: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        accounttypes: z.array(AccountTypeSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTypesIdAccountType: t.procedure
    .input(z.object({ id_account_type: z.int(), expand: z.string().exactOptional() }))
    .output(AccountTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
