import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      arn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
    }),
  )
  .output(DeleteResponsePlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
