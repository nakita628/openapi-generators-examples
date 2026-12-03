import { os } from '@orpc/server'
import {
  UpdateSMBSecurityStrategyInputSchema,
  UpdateSMBSecurityStrategyOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy',
    description:
      '<p>Updates the SMB security strategy on a file gateway. This action is only supported in file gateways.</p> <note> <p>This API is called Security level in the User Guide.</p> <p>A higher security level can affect performance of the gateway.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateSMBSecurityStrategyInputSchema)
  .output(UpdateSMBSecurityStrategyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
