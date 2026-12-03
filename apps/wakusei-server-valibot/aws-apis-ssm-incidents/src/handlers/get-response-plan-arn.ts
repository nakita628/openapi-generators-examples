import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetResponsePlanOutputSchema } from '../components'

export const getGetResponsePlanArn = os
  .route({
    method: 'GET',
    path: '/getResponsePlan#arn',
    description: 'Retrieves the details of the specified response plan.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      arn: v.pipe(
        v.string(),
        v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
        v.minCodePoints(0),
        v.maxCodePoints(1000),
      ),
    }),
  )
  .output(GetResponsePlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
