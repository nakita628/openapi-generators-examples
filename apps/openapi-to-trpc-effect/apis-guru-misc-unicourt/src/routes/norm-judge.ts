import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  AssociatedNormPartyResponseSchema,
  NormJudgeSchema,
} from '../components'

const t = initTRPC.create()

export const normJudgeRouter = t.router({
  getNormJudgeNormJudgeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normJudgeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NormJudgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormAttorneys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normJudgeId: Schema.String.check(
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
    .output(Schema.toStandardSchemaV1(AssociatedNormAttorneyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeNormJudgeIdAssociatedNormLawFirms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normJudgeId: Schema.String.check(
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
  getNormJudgeNormJudgeIdAssociatedNormParties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normJudgeId: Schema.String.check(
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
})
