import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAnExternalAccountParametersSchema,
  ExternalAccountListSchema,
  ExternalAccountSchema,
} from '../components'

const t = initTRPC.create()

export const externalAccountsRouter = t.router({
  getExternalAccounts: t.procedure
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
        'status.in': z
          .array(z.enum(['active', 'archived']))
          .meta({
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          })
          .exactOptional(),
      }),
    )
    .output(ExternalAccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalAccounts: t.procedure
    .input(CreateAnExternalAccountParametersSchema)
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalAccountsExternalAccountId: t.procedure
    .input(
      z.object({
        external_account_id: z
          .string()
          .meta({ description: 'The identifier of the External Account.' }),
      }),
    )
    .output(ExternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalAccountsExternalAccountId: t.procedure
    .input(
      z.object({
        external_account_id: z.string().meta({ description: 'The external account identifier.' }),
        description: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The description you choose to give the external account.' })
          .exactOptional(),
        status: z
          .enum(['active', 'archived'])
          .meta({ description: 'The status of the External Account.' })
          .exactOptional(),
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
