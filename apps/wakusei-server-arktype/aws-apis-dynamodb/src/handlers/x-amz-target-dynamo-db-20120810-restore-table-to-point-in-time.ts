import { os } from '@orpc/server'
import {
  RestoreTableToPointInTimeInputSchema,
  RestoreTableToPointInTimeOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810RestoreTableToPointInTime = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime',
    description:
      '<p>Restores the specified table to the specified point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. You can restore your table to any point in time during the last 35 days. Any number of users can execute up to 4 concurrent restores (any type of restore) in a given account. </p> <p> When you restore using point in time recovery, DynamoDB restores your table data to the state based on the selected date and time (day:hour:minute:second) to a new table. </p> <p> Along with data, the following are also included on the new restored table using point in time recovery: </p> <ul> <li> <p>Global secondary indexes (GSIs)</p> </li> <li> <p>Local secondary indexes (LSIs)</p> </li> <li> <p>Provisioned read and write capacity</p> </li> <li> <p>Encryption settings</p> <important> <p> All these settings come from the current settings of the source table at the time of restore. </p> </important> </li> </ul> <p>You must manually set up the following on the restored table:</p> <ul> <li> <p>Auto scaling policies</p> </li> <li> <p>IAM policies</p> </li> <li> <p>Amazon CloudWatch metrics and alarms</p> </li> <li> <p>Tags</p> </li> <li> <p>Stream settings</p> </li> <li> <p>Time to Live (TTL) settings</p> </li> <li> <p>Point in time recovery settings</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(RestoreTableToPointInTimeInputSchema)
  .output(RestoreTableToPointInTimeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
