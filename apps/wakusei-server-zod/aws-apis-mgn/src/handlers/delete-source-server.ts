import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'Request to delete Source Server from service by Server ID.' }),
    }),
  )
  .output(DeleteSourceServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
