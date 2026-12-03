import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeTestCasesOutputSchema, StringSchema, TestCaseFilterSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DescribeTestCasesRouter = t.router({
  postXAmzTargetCodeBuild20161006DescribeTestCases: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
