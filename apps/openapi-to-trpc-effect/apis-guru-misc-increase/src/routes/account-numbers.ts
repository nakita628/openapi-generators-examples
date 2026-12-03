import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountNumberListSchema,
  AccountNumberSchema,
  CreateAnAccountNumberParametersSchema,
} from '../components'

const t = initTRPC.create()

export const accountNumbersRouter = t.router({
  getAccountNumbers: t.procedure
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
          status: Schema.optionalKey(
            Schema.Literals(['active', 'disabled', 'canceled']).annotate({
              description: 'The status to retrieve Account Numbers for.',
            }),
          ),
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter Account Numbers to those belonging to the specified Account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountNumberListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNumbers: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnAccountNumberParametersSchema))
    .output(Schema.toStandardSchemaV1(AccountNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumbersAccountNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_number_id: Schema.String.annotate({
            description: 'The identifier of the Account Number to retrieve.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountNumberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountNumbersAccountNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_number_id: Schema.String.annotate({
            description: 'The identifier of the Account Number.',
          }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The name you choose for the Account Number.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'disabled', 'canceled']).annotate({
              description: 'This indicates if transfers can be made to the Account Number.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
