import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteReplicationSetOutputSchema } from '../components'

export const postDeleteReplicationSetArn = os
  .route({
    method: 'POST',
    path: '/deleteReplicationSet#arn',
    description:
      'Deletes all Regions in your replication set. Deleting the replication set deletes all Incident Manager data.',
    successStatus: 204,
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
  .output(DeleteReplicationSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
