import { os } from '@orpc/server'
import { type } from 'arktype'
import { SourceServerSchema } from '../components'

export const postStartReplication = os
  .route({
    method: 'POST',
    path: '/StartReplication',
    description: 'Starts replication for SNAPSHOT_SHIPPING agents.',
    successDescription: 'Success',
  })
  .input(
    type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('ID of source server on which to start replication.'),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
