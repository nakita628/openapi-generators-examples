import { os } from '@orpc/server'
import * as v from 'valibot'
import { SourceServerSchema } from '../components'

export const postMarkAsArchived = os
  .route({
    method: 'POST',
    path: '/MarkAsArchived',
    description:
      'Archives specific Source Servers by setting the SourceServer.isArchived property to true for specified SourceServers by ID. This command only works for SourceServers with a lifecycle. state which equals DISCONNECTED or CUTOVER.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Mark as archived by Source Server ID.'),
      ),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
