import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    }),
  )
  .output(DeleteReplicationSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
