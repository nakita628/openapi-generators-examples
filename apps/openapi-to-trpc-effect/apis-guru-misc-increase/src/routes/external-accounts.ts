import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAnExternalAccountParametersSchema,
  ExternalAccountListSchema,
  ExternalAccountSchema,
} from '../components'

const t = initTRPC.create()

export const externalAccountsRouter = t.router({
  getExternalAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            }),
          ),
          'status.in': Schema.optionalKey(
            Schema.Array(Schema.Literals(['active', 'archived'])).annotate({
              description:
                'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalAccountListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnExternalAccountParametersSchema))
    .output(Schema.toStandardSchemaV1(ExternalAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalAccountsExternalAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_account_id: Schema.String.annotate({
            description: 'The identifier of the External Account.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalAccountsExternalAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_account_id: Schema.String.annotate({
            description: 'The external account identifier.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The description you choose to give the external account.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'archived']).annotate({
              description: 'The status of the External Account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
