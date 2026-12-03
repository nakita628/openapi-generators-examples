import { os } from '@orpc/server'
import * as z from 'zod'
import { GetReplicationSetOutputSchema } from '../components'

export const getGetReplicationSetArn = os
  .route({
    method: 'GET',
    path: '/getReplicationSet#arn',
    description: 'Retrieve your Incident Manager replication set.',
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
  .output(GetReplicationSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
