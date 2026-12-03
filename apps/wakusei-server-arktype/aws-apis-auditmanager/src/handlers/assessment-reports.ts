import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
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
    type({
      s3RelativePath: type('string')
        .and(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
        ),
    }),
  )
  .output(ValidateAssessmentReportIntegrityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
