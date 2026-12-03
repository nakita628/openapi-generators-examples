import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AgentFilterSchema, ArnSchema, ListAssessmentRunAgentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListAssessmentRunAgentsRouter = t.router({
  postXAmzTargetInspectorServiceListAssessmentRunAgents: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        assessmentRunArn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'The ARN that specifies the assessment run whose agents you want to list.',
            }),
        ),
        filter: z
          .intersection(
            AgentFilterSchema,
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
    .output(ListAssessmentRunAgentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
