import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeTestCasesOutputSchema, StringSchema, TestCaseFilterSchema } from '../components'

export const postXAmzTargetCodeBuild20161006DescribeTestCases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DescribeTestCases',
    description: ' Returns a list of details about test cases for a report. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      reportArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(' The ARN of the report for which test cases are returned. '),
        ),
      ]),
      filter: v.optional(
        v.intersect([
          TestCaseFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A <code>TestCaseFilter</code> object used to filter the returned reports. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeTestCasesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
