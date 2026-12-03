import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountNumberListSchema,
  AccountNumberSchema,
  CreateAnAccountNumberParametersSchema,
} from '../components'

const t = initTRPC.create()

export const accountNumbersRouter = t.router({
  getAccountNumbers: t.procedure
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
        status: z
          .enum(['active', 'disabled', 'canceled'])
          .meta({ description: 'The status to retrieve Account Numbers for.' })
          .exactOptional(),
        account_id: z
          .string()
          .meta({
            description: 'Filter Account Numbers to those belonging to the specified Account.',
          })
          .exactOptional(),
      }),
    )
    .output(AccountNumberListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNumbers: t.procedure
    .input(CreateAnAccountNumberParametersSchema)
    .output(AccountNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumbersAccountNumberId: t.procedure
    .input(
      z.object({
        account_number_id: z
          .string()
          .meta({ description: 'The identifier of the Account Number to retrieve.' }),
      }),
    )
    .output(AccountNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountNumbersAccountNumberId: t.procedure
    .input(
      z.object({
        account_number_id: z
          .string()
          .meta({ description: 'The identifier of the Account Number.' }),
        name: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The name you choose for the Account Number.' })
          .exactOptional(),
        status: z
          .enum(['active', 'disabled', 'canceled'])
          .meta({ description: 'This indicates if transfers can be made to the Account Number.' })
          .exactOptional(),
      }),
    )
    .output(AccountNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
