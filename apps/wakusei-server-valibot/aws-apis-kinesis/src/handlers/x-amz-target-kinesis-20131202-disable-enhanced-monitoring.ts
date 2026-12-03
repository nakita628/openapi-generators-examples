import { os } from '@orpc/server'
import { DisableEnhancedMonitoringInputSchema, EnhancedMonitoringOutputSchema } from '../components'

export const postXAmzTargetKinesis20131202DisableEnhancedMonitoring = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring',
    description:
      '<p>Disables enhanced monitoring.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note>',
    successDescription: 'Success',
  })
  .input(DisableEnhancedMonitoringInputSchema)
  .output(EnhancedMonitoringOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
