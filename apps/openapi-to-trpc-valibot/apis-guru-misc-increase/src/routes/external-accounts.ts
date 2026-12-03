import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateAnExternalAccountParametersSchema,
  ExternalAccountListSchema,
  ExternalAccountSchema,
} from '../components'

const t = initTRPC.create()

export const externalAccountsRouter = t.router({
  getExternalAccounts: t.procedure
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
          'status.in': v.pipe(
            v.array(v.picklist(['active', 'archived'])),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        }),
      ),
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
      v.object({
        external_account_id: v.pipe(
          v.string(),
          v.description('The identifier of the External Account.'),
        ),
      }),
    )
    .output(ExternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalAccountsExternalAccountId: t.procedure
    .input(
      v.object({
        external_account_id: v.pipe(v.string(), v.description('The external account identifier.')),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The description you choose to give the external account.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'archived']),
            v.description('The status of the External Account.'),
          ),
        ),
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
