import { os } from '@orpc/server'
import { type } from 'arktype'
import { BackupIdSchema, DescribeBackupsResponseSchema, ServerNameSchema } from '../components'

export const postXAmzTargetOpsWorksCMV20161101DescribeBackups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups',
    description:
      '<p> Describes backups. The results are ordered by time, with newest backups first. If you do not specify a BackupId or ServerName, the command returns all backups. </p> <p> This operation is synchronous. </p> <p> A <code>ResourceNotFoundException</code> is thrown when the backup does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'BackupId?': type(BackupIdSchema).and(
        type('unknown').describe('Describes a single backup. '),
      ),
      'ServerName?': type(ServerNameSchema).and(
        type('unknown').describe('Returns backups for the server with the specified ServerName. '),
      ),
    }),
  )
  .output(DescribeBackupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
