import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetReplicationSetOutputSchema } from '../components'

export const getGetReplicationSetArn = os
  .route({
    method: 'GET',
    path: '/getReplicationSet#arn',
    description: 'Retrieve your Incident Manager replication set.',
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
  .output(GetReplicationSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
