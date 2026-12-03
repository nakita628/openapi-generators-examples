import { os } from '@orpc/server'
import { ListBackupsInputSchema, ListBackupsOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListBackups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListBackups',
    description:
      '<p>List backups associated with an Amazon Web Services account. To list backups for a given table, specify <code>TableName</code>. <code>ListBackups</code> returns a paginated list of results with at most 1 MB worth of items in a page. You can also specify a maximum number of entries to be returned in a page.</p> <p>In the request, start time is inclusive, but end time is exclusive. Note that these boundaries are for the time at which the original backup was requested.</p> <p>You can call <code>ListBackups</code> a maximum of five times per second.</p>',
    successDescription: 'Success',
  })
  .input(ListBackupsInputSchema)
  .output(ListBackupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
