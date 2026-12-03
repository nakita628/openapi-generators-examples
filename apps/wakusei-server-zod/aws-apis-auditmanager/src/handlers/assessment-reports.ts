import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/=]*$/)
        .min(1)
        .max(1000)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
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
    z.object({
      s3RelativePath: z
        .string()
        .regex(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/)
        .min(1)
        .max(1024)
        .meta({
          description:
            ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
        }),
    }),
  )
  .output(ValidateAssessmentReportIntegrityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
