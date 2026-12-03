import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeCodeCoveragesOutputSchema,
  NonEmptyStringSchema,
  PercentageSchema,
  ReportCodeCoverageSortByTypeSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DescribeCodeCoveragesRouter = t.router({
  postXAmzTargetCodeBuild20161006DescribeCodeCoverages: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        reportArn: z.intersection(
          NonEmptyStringSchema,
          z
            .any()
            .meta({ description: ' The ARN of the report for which test cases are returned. ' }),
        ),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies if the results are sorted in ascending or descending order.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
