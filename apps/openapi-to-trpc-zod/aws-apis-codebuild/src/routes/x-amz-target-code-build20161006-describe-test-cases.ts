import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeTestCasesOutputSchema, StringSchema, TestCaseFilterSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DescribeTestCasesRouter = t.router({
  postXAmzTargetCodeBuild20161006DescribeTestCases: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        reportArn: z.intersection(
          StringSchema,
          z
            .any()
            .meta({ description: ' The ARN of the report for which test cases are returned. ' }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
