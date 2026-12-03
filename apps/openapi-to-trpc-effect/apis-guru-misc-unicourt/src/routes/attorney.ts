import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttorneySchema, PartyAttorneyAssociationsSchema } from '../components'

const t = initTRPC.create()

export const attorneyRouter = t.router({
  getAttorneyAttorneyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attorneyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttorneySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttorneyAttorneyIdAssociatedParties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attorneyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['ATTYgu01be2e4de654'] }),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartyAttorneyAssociationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
