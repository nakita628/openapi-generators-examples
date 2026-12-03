import { os } from '@orpc/server'
import * as v from 'valibot'
import { IncidentIdSchema, ListEngagementsResultSchema, TimeRangeSchema } from '../components'

export const postXAmzTargetSSMContactsListEngagements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListEngagements',
    description: 'Lists all engagements that have happened in an incident.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      IncidentId: v.optional(
        v.intersect([
          IncidentIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
            ),
          ),
        ]),
      ),
      TimeRangeValue: v.optional(
        v.intersect([
          TimeRangeSchema,
          v.pipe(v.any(), v.description('The time range to lists engagements for an incident.')),
        ]),
      ),
    }),
  )
  .output(ListEngagementsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
