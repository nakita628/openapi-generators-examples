import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The Amazon Resource Name (ARN) of the response plan.'),
    }),
  )
  .output(DeleteResponsePlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
