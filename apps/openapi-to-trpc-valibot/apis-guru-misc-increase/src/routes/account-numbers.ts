import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountNumberListSchema,
  AccountNumberSchema,
  CreateAnAccountNumberParametersSchema,
} from '../components'

const t = initTRPC.create()

export const accountNumbersRouter = t.router({
  getAccountNumbers: t.procedure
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
          status: v.pipe(
            v.picklist(['active', 'disabled', 'canceled']),
            v.description('The status to retrieve Account Numbers for.'),
          ),
          account_id: v.pipe(
            v.string(),
            v.description('Filter Account Numbers to those belonging to the specified Account.'),
          ),
        }),
      ),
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
      v.object({
        account_number_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Number to retrieve.'),
        ),
      }),
    )
    .output(AccountNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountNumbersAccountNumberId: t.procedure
    .input(
      v.object({
        account_number_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Number.'),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The name you choose for the Account Number.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'disabled', 'canceled']),
            v.description('This indicates if transfers can be made to the Account Number.'),
          ),
        ),
      }),
    )
    .output(AccountNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
