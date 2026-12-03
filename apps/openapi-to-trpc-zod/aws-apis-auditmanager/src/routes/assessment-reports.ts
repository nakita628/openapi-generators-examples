import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListAssessmentReportsResponseSchema,
  ValidateAssessmentReportIntegrityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentReportsRouter = t.router({
  getAssessmentReports: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(ListAssessmentReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentReportsIntegrity: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
