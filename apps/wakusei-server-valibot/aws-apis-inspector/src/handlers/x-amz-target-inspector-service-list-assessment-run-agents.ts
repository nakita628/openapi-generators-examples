import { os } from '@orpc/server'
import * as v from 'valibot'
import { AgentFilterSchema, ArnSchema, ListAssessmentRunAgentsResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceListAssessmentRunAgents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.ListAssessmentRunAgents',
    description:
      'Lists the agents of the assessment runs that are specified by the ARNs of the assessment runs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      assessmentRunArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN that specifies the assessment run whose agents you want to list.'),
        ),
      ]),
      filter: v.optional(
        v.intersect([
          AgentFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListAssessmentRunAgentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
