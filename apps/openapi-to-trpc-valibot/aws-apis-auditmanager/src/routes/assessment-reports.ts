import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListAssessmentReportsResponseSchema,
  ValidateAssessmentReportIntegrityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentReportsRouter = t.router({
  getAssessmentReports: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Max results in the page.'),
          ),
        }),
      ),
    )
    .output(ListAssessmentReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentReportsIntegrity: t.procedure
    .input(
      v.object({
        s3RelativePath: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
          ),
        ),
      }),
    )
    .output(ValidateAssessmentReportIntegrityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
