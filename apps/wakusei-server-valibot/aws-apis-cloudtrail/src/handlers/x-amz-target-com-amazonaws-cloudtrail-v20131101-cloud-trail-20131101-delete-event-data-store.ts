import { os } from '@orpc/server'
import {
  DeleteEventDataStoreRequestSchema,
  DeleteEventDataStoreResponseSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteEventDataStore =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteEventDataStore',
      description:
        '<p>Disables the event data store specified by <code>EventDataStore</code>, which accepts an event data store ARN. After you run <code>DeleteEventDataStore</code>, the event data store enters a <code>PENDING_DELETION</code> state, and is automatically deleted after a wait period of seven days. <code>TerminationProtectionEnabled</code> must be set to <code>False</code> on the event data store; this operation cannot work if <code>TerminationProtectionEnabled</code> is <code>True</code>.</p> <p>After you run <code>DeleteEventDataStore</code> on an event data store, you cannot run <code>ListQueries</code>, <code>DescribeQuery</code>, or <code>GetQueryResults</code> on queries that are using an event data store in a <code>PENDING_DELETION</code> state. An event data store in the <code>PENDING_DELETION</code> state does not incur costs.</p>',
      successDescription: 'Success',
    })
    .input(DeleteEventDataStoreRequestSchema)
    .output(DeleteEventDataStoreResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
