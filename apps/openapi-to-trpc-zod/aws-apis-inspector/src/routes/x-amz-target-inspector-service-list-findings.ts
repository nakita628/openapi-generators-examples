import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FindingFilterSchema,
  ListFindingsResponseSchema,
  ListParentArnListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListFindingsRouter = t.router({
  postXAmzTargetInspectorServiceListFindings: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        assessmentRunArns: z
          .intersection(
            ListParentArnListSchema,
            z
              .any()
              .meta({
                description:
                  'The ARNs of the assessment runs that generate the findings that you want to list.',
              }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            FindingFilterSchema,
            z
              .any()
              .meta({
                description:
                  "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
