import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListAssessmentReportsResponseSchema,
  ValidateAssessmentReportIntegrityResponseSchema,
} from '../components'

export const getAssessmentReports = os
  .route({
    method: 'GET',
    path: '/assessmentReports',
    description: ' Returns a list of assessment reports created in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9+\/=]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('Max results in the page.'),
        ),
      ),
    }),
  )
  .output(ListAssessmentReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssessmentReportsIntegrity = os
  .route({
    method: 'POST',
    path: '/assessmentReports/integrity',
    description: ' Validates the integrity of an assessment report in Audit Manager. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
