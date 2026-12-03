import { os } from '@orpc/server'
import * as z from 'zod'
import { SourceServerSchema } from '../components'

export const postRetryDataReplication = os
  .route({
    method: 'POST',
    path: '/RetryDataReplication',
    description:
      'Causes the data replication initiation sequence to begin immediately upon next Handshake for specified SourceServer IDs, regardless of when the previous initiation started. This command will not work if the SourceServer is not stalled or is in a DISCONNECTED or STOPPED state.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'Retry data replication for Source Server ID.' }),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
