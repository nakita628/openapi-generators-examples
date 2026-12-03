import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetTriggersResponseSchema, NameStringSchema } from '../components'

export const postXAmzTargetAWSGlueGetTriggers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetTriggers',
    description: 'Gets all the triggers associated with a job.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'DependentJobName?': type(NameStringSchema).and(
        type('unknown').describe(
          'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
        ),
      ),
    }),
  )
  .output(GetTriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
