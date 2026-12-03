import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListReportsForReportGroupOutputSchema,
  ReportFilterSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListReportsForReportGroupRouter = t.router({
  postXAmzTargetCodeBuild20161006ListReportsForReportGroup: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        reportGroupArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ARN of the report group for which you want to return report ARNs. ',
            ),
          ),
        ]),
        sortOrder: v.optional(
          v.intersect([
            SortOrderTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Use to specify whether the results are returned in ascending or descending order. ',
              ),
            ),
          ]),
        ),
        filter: v.optional(
          v.intersect([
            ReportFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                ' A <code>ReportFilter</code> object used to filter the returned reports. ',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListReportsForReportGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
