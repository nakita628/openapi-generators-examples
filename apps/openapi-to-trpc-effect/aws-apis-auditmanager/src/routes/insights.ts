import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetInsightsByAssessmentResponseSchema,
  GetInsightsResponseSchema,
  ListAssessmentControlInsightsByControlDomainResponseSchema,
  ListControlDomainInsightsByAssessmentResponseSchema,
  ListControlDomainInsightsResponseSchema,
  ListControlInsightsByControlDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const insightsRouter = t.router({
  getInsights: t.procedure
    .output(Schema.toStandardSchemaV1(GetInsightsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsAssessmentsAssessmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assessmentId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInsightsByAssessmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsControlsByAssessmentControlDomainIdAssessmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          controlDomainId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          assessmentId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9+\/=]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Max results in the page.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAssessmentControlInsightsByControlDomainResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsControlDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9+\/=]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Max results in the page.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListControlDomainInsightsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsControlDomainsByAssessmentAssessmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assessmentId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9+\/=]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Max results in the page.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListControlDomainInsightsByAssessmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsControlsControlDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          controlDomainId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9+\/=]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Max results in the page.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListControlInsightsByControlDomainResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
