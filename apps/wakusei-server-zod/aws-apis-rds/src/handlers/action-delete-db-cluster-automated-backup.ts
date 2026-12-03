import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDBClusterAutomatedBackup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBClusterAutomatedBackup',
    description:
      'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DbClusterResourceId: z.string(),
      Action: z.literal('DeleteDBClusterAutomatedBackup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBClusterAutomatedBackup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBClusterAutomatedBackup',
    description:
      'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteDBClusterAutomatedBackup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
