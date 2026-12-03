import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListAssessmentReportsResponseSchema,
  ValidateAssessmentReportIntegrityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentReportsRouter = t.router({
  getAssessmentReports: t.procedure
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
    .output(Schema.toStandardSchemaV1(ListAssessmentReportsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentReportsIntegrity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          s3RelativePath: Schema.String.check(
            Schema.isPattern(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValidateAssessmentReportIntegrityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
