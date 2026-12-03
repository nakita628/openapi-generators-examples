import { os } from '@orpc/server'
import * as z from 'zod'
import { SourceServerSchema } from '../components'

export const postStartReplication = os
  .route({
    method: 'POST',
    path: '/StartReplication',
    description: 'Starts replication for SNAPSHOT_SHIPPING agents.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'ID of source server on which to start replication.' }),
    }),
  )
  .output(SourceServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
