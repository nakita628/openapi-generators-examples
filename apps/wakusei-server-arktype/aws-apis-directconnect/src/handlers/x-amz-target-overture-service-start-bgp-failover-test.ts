import { os } from '@orpc/server'
import {
  StartBgpFailoverTestRequestSchema,
  StartBgpFailoverTestResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceStartBgpFailoverTest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.StartBgpFailoverTest',
    description:
      '<p>Starts the virtual interface failover test that verifies your configuration meets your resiliency requirements by placing the BGP peering session in the DOWN state. You can then send traffic to verify that there are no outages.</p> <p>You can run the test on public, private, transit, and hosted virtual interfaces.</p> <p>You can use <a href="https://docs.aws.amazon.com/directconnect/latest/APIReference/API_ListVirtualInterfaceTestHistory.html">ListVirtualInterfaceTestHistory</a> to view the virtual interface test history.</p> <p>If you need to stop the test before the test interval completes, use <a href="https://docs.aws.amazon.com/directconnect/latest/APIReference/API_StopBgpFailoverTest.html">StopBgpFailoverTest</a>.</p>',
    successDescription: 'Success',
  })
  .input(StartBgpFailoverTestRequestSchema)
  .output(StartBgpFailoverTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
