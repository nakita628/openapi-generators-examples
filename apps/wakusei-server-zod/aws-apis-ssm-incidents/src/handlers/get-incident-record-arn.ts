import { os } from '@orpc/server'
import * as z from 'zod'
import { GetIncidentRecordOutputSchema } from '../components'

export const getGetIncidentRecordArn = os
  .route({
    method: 'GET',
    path: '/getIncidentRecord#arn',
    description: 'Returns the details for the specified incident record.',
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
  .output(GetIncidentRecordOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
