import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociatedNormJudgeResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  AssociatedNormPartyResponseSchema,
  CaseCountAnalyticsByNormAttorneyResponseSchema,
  NormAttorneySchema,
} from '../components'

const t = initTRPC.create()

export const normAttorneyRouter = t.router({
  getNormAttorneyNormAttorneyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normAttorneyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NormAttorneySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdAssociatedNormJudges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normAttorneyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pageNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociatedNormJudgeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdAssociatedNormLawFirms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normAttorneyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pageNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociatedNormLawFirmResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdAssociatedNormParties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normAttorneyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pageNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociatedNormPartyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorney: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normAttorneyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pageNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseCountAnalyticsByNormAttorneyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
