import { os } from '@orpc/server'
import {
  UpdateResourceDataSyncRequestSchema,
  UpdateResourceDataSyncResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMUpdateResourceDataSync = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdateResourceDataSync',
    description:
      "<p>Update a resource data sync. After you create a resource data sync for a Region, you can't change the account options for that sync. For example, if you create a sync in the us-east-2 (Ohio) Region and you choose the <code>Include only the current account</code> option, you can't edit that sync later and choose the <code>Include all accounts from my Organizations configuration</code> option. Instead, you must delete the first resource data sync, and create a new one.</p> <note> <p>This API operation only supports a resource data sync that was created with a SyncFromSource <code>SyncType</code>.</p> </note>",
    successDescription: 'Success',
  })
  .input(UpdateResourceDataSyncRequestSchema)
  .output(UpdateResourceDataSyncResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
