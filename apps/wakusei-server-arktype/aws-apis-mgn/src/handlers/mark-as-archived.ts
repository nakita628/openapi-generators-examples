import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Mark as archived by Source Server ID.'),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
