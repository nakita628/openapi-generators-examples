import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountSchema, InstitutionSchema } from '../components'

const t = initTRPC.create()

export const institutionsRouter = t.router({
  getInstitutionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(InstitutionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstitutionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          currency_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new currency code for the institution.',
              jsonSchemaExamples: ['NZD'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new title for the institution.',
              jsonSchemaExamples: ['Bank of Foo'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstitutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstitutionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          merge_into_institution_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstitutionsIdAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
