import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteSourceServerResponseSchema } from '../components'

export const postDeleteSourceServer = os
  .route({
    method: 'POST',
    path: '/DeleteSourceServer',
    description: 'Deletes a single source server by ID.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Request to delete Source Server from service by Server ID.'),
    }),
  )
  .output(DeleteSourceServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
