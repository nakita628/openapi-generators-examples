import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeCodeCoveragesOutputSchema,
  NonEmptyStringSchema,
  PercentageSchema,
  ReportCodeCoverageSortByTypeSchema,
  SortOrderTypeSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006DescribeCodeCoverages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DescribeCodeCoverages',
    description: 'Retrieves one or more code coverage reports.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      reportArn: type(NonEmptyStringSchema).and(
        type('unknown').describe(' The ARN of the report for which test cases are returned. '),
      ),
      'sortOrder?': type(SortOrderTypeSchema).and(
        type('unknown').describe(
          'Specifies if the results are sorted in ascending or descending order.',
        ),
      ),
      'sortBy?': type(ReportCodeCoverageSortByTypeSchema).and(
        type('unknown').describe(
          '<p>Specifies how the results are sorted. Possible values are:</p> <dl> <dt>FILE_PATH</dt> <dd> <p>The results are sorted by file path.</p> </dd> <dt>LINE_COVERAGE_PERCENTAGE</dt> <dd> <p>The results are sorted by the percentage of lines that are covered.</p> </dd> </dl>',
        ),
      ),
      'minLineCoveragePercentage?': type(PercentageSchema).and(
        type('unknown').describe('The minimum line coverage percentage to report.'),
      ),
      'maxLineCoveragePercentage?': type(PercentageSchema).and(
        type('unknown').describe('The maximum line coverage percentage to report.'),
      ),
    }),
  )
  .output(DescribeCodeCoveragesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
