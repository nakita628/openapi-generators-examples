import { os } from '@orpc/server'
import * as z from 'zod'
import { IncidentIdSchema, ListEngagementsResultSchema, TimeRangeSchema } from '../components'

export const postXAmzTargetSSMContactsListEngagements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListEngagements',
    description: 'Lists all engagements that have happened in an incident.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IncidentId: z
        .intersection(
          IncidentIdSchema,
          z
            .any()
            .meta({
              description:
                "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
            }),
        )
        .exactOptional(),
      TimeRangeValue: z
        .intersection(
          TimeRangeSchema,
          z.any().meta({ description: 'The time range to lists engagements for an incident.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListEngagementsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
