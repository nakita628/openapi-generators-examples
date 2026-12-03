import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteResponsePlanOutputSchema } from '../components'

export const postDeleteResponsePlan = os
  .route({
    method: 'POST',
    path: '/deleteResponsePlan',
    description:
      'Deletes the specified response plan. Deleting a response plan stops all linked CloudWatch alarms and EventBridge events from creating an incident with this response plan.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description('The Amazon Resource Name (ARN) of the response plan.'),
      ),
    }),
  )
  .output(DeleteResponsePlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
