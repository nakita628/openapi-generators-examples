import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NormPartySearchResponseSchema } from '../components'

const t = initTRPC.create()

export const normPartySearchRouter = t.router({
  getNormPartySearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NormPartySearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartySearchNormPartySearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartySearchId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NormPartySearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
