import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssessmentRunFilterSchema,
  ListAssessmentRunsResponseSchema,
  ListParentArnListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListAssessmentRunsRouter = t.router({
  postXAmzTargetInspectorServiceListAssessmentRuns: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        assessmentTemplateArns: z
          .intersection(
            ListParentArnListSchema,
            z
              .any()
              .meta({
                description:
                  'The ARNs that specify the assessment templates whose assessment runs you want to list.',
              }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            AssessmentRunFilterSchema,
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
    .output(ListAssessmentRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
