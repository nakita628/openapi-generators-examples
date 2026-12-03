import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCompleteMigration = os
  .route({
    method: 'GET',
    path: '/#Action=CompleteMigration',
    description: 'Complete the migration of data.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReplicationGroupId: z.string(),
      Force: z.stringbool().exactOptional(),
      Action: z.literal('CompleteMigration'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCompleteMigration = os
  .route({
    method: 'POST',
    path: '/#Action=CompleteMigration',
    description: 'Complete the migration of data.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CompleteMigration'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
