import { os } from '@orpc/server'
import {
  DeleteScheduledActionRequestSchema,
  DeleteScheduledActionResponseSchema,
} from '../components'

export const postXAmzTargetAnyScaleFrontendServiceDeleteScheduledAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction',
    description:
      '<p>Deletes the specified scheduled action for an Application Auto Scaling scalable target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/scheduled-scaling-additional-cli-commands.html#delete-scheduled-action">Delete a scheduled action</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteScheduledActionRequestSchema)
  .output(DeleteScheduledActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
