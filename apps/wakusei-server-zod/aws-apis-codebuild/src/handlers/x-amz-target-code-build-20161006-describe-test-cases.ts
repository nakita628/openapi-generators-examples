import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeTestCasesOutputSchema, StringSchema, TestCaseFilterSchema } from '../components'

export const postXAmzTargetCodeBuild20161006DescribeTestCases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DescribeTestCases',
    description: ' Returns a list of details about test cases for a report. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      reportArn: z.intersection(
        StringSchema,
        z.any().meta({ description: ' The ARN of the report for which test cases are returned. ' }),
      ),
      filter: z
        .intersection(
          TestCaseFilterSchema,
          z
            .any()
            .meta({
              description:
                ' A <code>TestCaseFilter</code> object used to filter the returned reports. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeTestCasesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
