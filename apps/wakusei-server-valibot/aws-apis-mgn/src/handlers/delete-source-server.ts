import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Request to delete Source Server from service by Server ID.'),
      ),
    }),
  )
  .output(DeleteSourceServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
