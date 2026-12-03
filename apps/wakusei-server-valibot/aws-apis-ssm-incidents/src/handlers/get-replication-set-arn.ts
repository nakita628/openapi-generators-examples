import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetReplicationSetOutputSchema } from '../components'

export const getGetReplicationSetArn = os
  .route({
    method: 'GET',
    path: '/getReplicationSet#arn',
    description: 'Retrieve your Incident Manager replication set.',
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
  .output(GetReplicationSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
