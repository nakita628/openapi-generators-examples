import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        reportGroupArn: z.intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                ' The ARN of the report group for which you want to return report ARNs. ',
            }),
        ),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  ' Use to specify whether the results are returned in ascending or descending order. ',
              }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            ReportFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>ReportFilter</code> object used to filter the returned reports. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListReportsForReportGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
