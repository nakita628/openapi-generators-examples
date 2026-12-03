import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        reportArn: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(' The ARN of the report for which test cases are returned. '),
          ),
        ]),
        sortOrder: v.optional(
          v.intersect([
            SortOrderTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies if the results are sorted in ascending or descending order.',
              ),
            ),
          ]),
        ),
        sortBy: v.optional(
          v.intersect([
            ReportCodeCoverageSortByTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Specifies how the results are sorted. Possible values are:</p> <dl> <dt>FILE_PATH</dt> <dd> <p>The results are sorted by file path.</p> </dd> <dt>LINE_COVERAGE_PERCENTAGE</dt> <dd> <p>The results are sorted by the percentage of lines that are covered.</p> </dd> </dl>',
              ),
            ),
          ]),
        ),
        minLineCoveragePercentage: v.optional(
          v.intersect([
            PercentageSchema,
            v.pipe(v.any(), v.description('The minimum line coverage percentage to report.')),
          ]),
        ),
        maxLineCoveragePercentage: v.optional(
          v.intersect([
            PercentageSchema,
            v.pipe(v.any(), v.description('The maximum line coverage percentage to report.')),
          ]),
        ),
      }),
    )
    .output(DescribeCodeCoveragesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
