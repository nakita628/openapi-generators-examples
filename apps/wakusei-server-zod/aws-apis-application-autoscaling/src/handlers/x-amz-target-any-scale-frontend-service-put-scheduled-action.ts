import { os } from '@orpc/server'
import { PutScheduledActionRequestSchema, PutScheduledActionResponseSchema } from '../components'

export const postXAmzTargetAnyScaleFrontendServicePutScheduledAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction',
    description:
      '<p>Creates or updates a scheduled action for an Application Auto Scaling scalable target. </p> <p>Each scalable target is identified by a service namespace, resource ID, and scalable dimension. A scheduled action applies to the scalable target identified by those three attributes. You cannot create a scheduled action until you have registered the resource as a scalable target.</p> <p>When you specify start and end times with a recurring schedule using a cron expression or rates, they form the boundaries for when the recurring action starts and stops.</p> <p>To update a scheduled action, specify the parameters that you want to change. If you don\'t specify start and end times, the old values are deleted.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-scheduled-scaling.html">Scheduled scaling</a> in the <i>Application Auto Scaling User Guide</i>.</p> <note> <p>If a scalable target is deregistered, the scalable target is no longer available to run scheduled actions. Any scheduled actions that were specified for the scalable target are deleted.</p> </note>',
    successDescription: 'Success',
  })
  .input(PutScheduledActionRequestSchema)
  .output(PutScheduledActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
