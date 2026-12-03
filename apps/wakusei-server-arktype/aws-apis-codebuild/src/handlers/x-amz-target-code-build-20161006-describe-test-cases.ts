import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeTestCasesOutputSchema, StringSchema, TestCaseFilterSchema } from '../components'

export const postXAmzTargetCodeBuild20161006DescribeTestCases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DescribeTestCases',
    description: ' Returns a list of details about test cases for a report. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      reportArn: type(StringSchema).and(
        type('unknown').describe(' The ARN of the report for which test cases are returned. '),
      ),
      'filter?': type(TestCaseFilterSchema).and(
        type('unknown').describe(
          ' A <code>TestCaseFilter</code> object used to filter the returned reports. ',
        ),
      ),
    }),
  )
  .output(DescribeTestCasesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
