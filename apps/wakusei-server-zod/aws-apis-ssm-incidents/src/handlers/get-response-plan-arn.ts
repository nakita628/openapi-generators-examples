import { os } from '@orpc/server'
import * as z from 'zod'
import { GetResponsePlanOutputSchema } from '../components'

export const getGetResponsePlanArn = os
  .route({
    method: 'GET',
    path: '/getResponsePlan#arn',
    description: 'Retrieves the details of the specified response plan.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000),
    }),
  )
  .output(GetResponsePlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
