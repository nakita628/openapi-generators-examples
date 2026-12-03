import { os } from '@orpc/server'
import { EnableEnhancedMonitoringInputSchema, EnhancedMonitoringOutputSchema } from '../components'

export const postXAmzTargetKinesis20131202EnableEnhancedMonitoring = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring',
    description:
      '<p>Enables enhanced Kinesis data stream monitoring for shard-level metrics.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note>',
    successDescription: 'Success',
  })
  .input(EnableEnhancedMonitoringInputSchema)
  .output(EnhancedMonitoringOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
