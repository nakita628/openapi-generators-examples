import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      reportArn: z.intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' The ARN of the report for which test cases are returned. ' }),
      ),
      sortOrder: z
        .intersection(
          SortOrderTypeSchema,
          z
            .any()
            .meta({
              description: 'Specifies if the results are sorted in ascending or descending order.',
            }),
        )
        .exactOptional(),
      sortBy: z
        .intersection(
          ReportCodeCoverageSortByTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>Specifies how the results are sorted. Possible values are:</p> <dl> <dt>FILE_PATH</dt> <dd> <p>The results are sorted by file path.</p> </dd> <dt>LINE_COVERAGE_PERCENTAGE</dt> <dd> <p>The results are sorted by the percentage of lines that are covered.</p> </dd> </dl>',
            }),
        )
        .exactOptional(),
      minLineCoveragePercentage: z
        .intersection(
          PercentageSchema,
          z.any().meta({ description: 'The minimum line coverage percentage to report.' }),
        )
        .exactOptional(),
      maxLineCoveragePercentage: z
        .intersection(
          PercentageSchema,
          z.any().meta({ description: 'The maximum line coverage percentage to report.' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeCodeCoveragesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
