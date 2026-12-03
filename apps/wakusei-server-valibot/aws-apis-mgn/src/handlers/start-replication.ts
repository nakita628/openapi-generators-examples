import { os } from '@orpc/server'
import * as v from 'valibot'
import { SourceServerSchema } from '../components'

export const postStartReplication = os
  .route({
    method: 'POST',
    path: '/StartReplication',
    description: 'Starts replication for SNAPSHOT_SHIPPING agents.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('ID of source server on which to start replication.'),
      ),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
