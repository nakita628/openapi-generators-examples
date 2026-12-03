import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetTriggersResponseSchema, NameStringSchema } from '../components'

export const postXAmzTargetAWSGlueGetTriggers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetTriggers',
    description: 'Gets all the triggers associated with a job.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DependentJobName: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetTriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
