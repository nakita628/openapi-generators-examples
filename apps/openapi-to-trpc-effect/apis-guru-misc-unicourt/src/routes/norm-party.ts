import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormJudgeResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  CaseCountAnalyticsByNormPartyResponseSchema,
  NormPartySchema,
} from '../components'

const t = initTRPC.create()

export const normPartyRouter = t.router({
  getNormPartyNormPartyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NormPartySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartyNormPartyIdAssociatedNormAttorneys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartyId: Schema.String.check(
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
  getNormPartyNormPartyIdAssociatedNormJudges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartyId: Schema.String.check(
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
  getNormPartyNormPartyIdAssociatedNormLawFirms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartyId: Schema.String.check(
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
  getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormParty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartyId: Schema.String.check(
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
    .output(Schema.toStandardSchemaV1(CaseCountAnalyticsByNormPartyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
