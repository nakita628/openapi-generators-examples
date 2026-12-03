import { os } from '@orpc/server'
import { UpdateFleetRequestSchema, UpdateFleetResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceUpdateFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateFleet',
    description:
      "<p>Updates the specified fleet.</p> <p>If the fleet is in the <code>STOPPED</code> state, you can update any attribute except the fleet name.</p> <p>If the fleet is in the <code>RUNNING</code> state, you can update the following based on the fleet type:</p> <ul> <li> <p>Always-On and On-Demand fleet types</p> <p>You can update the <code>DisplayName</code>, <code>ComputeCapacity</code>, <code>ImageARN</code>, <code>ImageName</code>, <code>IdleDisconnectTimeoutInSeconds</code>, and <code>DisconnectTimeoutInSeconds</code> attributes.</p> </li> <li> <p>Elastic fleet type</p> <p>You can update the <code>DisplayName</code>, <code>IdleDisconnectTimeoutInSeconds</code>, <code>DisconnectTimeoutInSeconds</code>, <code>MaxConcurrentSessions</code>, <code>SessionScriptS3Location</code> and <code>UsbDeviceFilterStrings</code> attributes.</p> </li> </ul> <p>If the fleet is in the <code>STARTING</code> or <code>STOPPED</code> state, you can't update it.</p>",
    successDescription: 'Success',
  })
  .input(UpdateFleetRequestSchema)
  .output(UpdateFleetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
