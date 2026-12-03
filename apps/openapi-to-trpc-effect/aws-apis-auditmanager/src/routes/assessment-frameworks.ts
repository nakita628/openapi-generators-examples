import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAssessmentFrameworkControlSetSchema,
  CreateAssessmentFrameworkResponseSchema,
  DeleteAssessmentFrameworkResponseSchema,
  GetAssessmentFrameworkResponseSchema,
  StartAssessmentFrameworkShareResponseSchema,
  TagValueSchema,
  UpdateAssessmentFrameworkControlSetSchema,
  UpdateAssessmentFrameworkResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentFrameworksRouter = t.router({
  postAssessmentFrameworks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/^[^\\]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: ' The name of the new custom framework. ' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: ' An optional description for the new custom framework. ' }),
          ),
          complianceType: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
            }),
          ),
          controlSets: Schema.Array(CreateAssessmentFrameworkControlSetSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description: ' The control sets that are associated with the framework. ',
            }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: ' The tags that are associated with the framework. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAssessmentFrameworkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentFrameworksFrameworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          frameworkId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAssessmentFrameworkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentFrameworksFrameworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          frameworkId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          name: Schema.String.check(
            Schema.isPattern(/^[^\\]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: ' The name of the framework to be updated. ' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: ' The description of the updated framework. ' }),
          ),
          complianceType: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
            }),
          ),
          controlSets: Schema.Array(UpdateAssessmentFrameworkControlSetSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description: ' The control sets that are associated with the framework. ',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAssessmentFrameworkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssessmentFrameworksFrameworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          frameworkId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAssessmentFrameworkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentFrameworksFrameworkIdShareRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          frameworkId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          destinationAccount: Schema.String.check(
            Schema.isPattern(/^[0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 12, {
              expected: 'a string of 12 characters',
            }),
          ).annotate({ description: ' The Amazon Web Services account of the recipient. ' }),
          destinationRegion: Schema.String.check(
            Schema.isPattern(/^[a-z]{2}-[a-z]+-[0-9]{1}$/),
          ).annotate({ description: ' The Amazon Web Services Region of the recipient. ' }),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w\W\s\S]*$/),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description: ' An optional comment from the sender about the share request. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartAssessmentFrameworkShareResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
