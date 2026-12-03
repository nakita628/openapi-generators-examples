import { os } from '@orpc/server'
import * as z from 'zod'
import { GetTriggersResponseSchema, NameStringSchema } from '../components'

export const postXAmzTargetAWSGlueGetTriggers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetTriggers',
    description: 'Gets all the triggers associated with a job.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DependentJobName: z
        .intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetTriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
