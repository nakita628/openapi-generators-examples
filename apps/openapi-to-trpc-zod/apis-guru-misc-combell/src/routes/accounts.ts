import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountDetailSchema,
  AccountSchema,
  AssetTypeSchema,
  CreateAccountSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      z.object({
        skip: z
          .int32()
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .int32()
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
        asset_type: AssetTypeSchema.exactOptional(),
        identifier: z
          .string()
          .nullable()
          .meta({ description: 'Return only accounts, matching the specified identifier.' })
          .exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure.input(CreateAccountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountId: t.procedure
    .input(
      z.object({
        account_id: z.int32().meta({ description: 'The id of the account.' }),
        accountId: z.string(),
      }),
    )
    .output(AccountDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
