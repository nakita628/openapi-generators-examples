import { os } from '@orpc/server'
import { UpdateSMBFileShareInputSchema, UpdateSMBFileShareOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630UpdateSMBFileShare = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare',
    description:
      '<p>Updates a Server Message Block (SMB) file share. This operation is only supported for S3 File Gateways.</p> <note> <p>To leave a file share field unchanged, set the corresponding input field to null.</p> </note> <important> <p>File gateways require Security Token Service (Amazon Web Services STS) to be activated to enable you to create a file share. Make sure that Amazon Web Services STS is activated in the Amazon Web Services Region you are creating your file gateway in. If Amazon Web Services STS is not activated in this Amazon Web Services Region, activate it. For information about how to activate Amazon Web Services STS, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and deactivating Amazon Web Services STS in an Amazon Web Services Region</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>File gateways don\'t support creating hard or symbolic links on a file share.</p> </important>',
    successDescription: 'Success',
  })
  .input(UpdateSMBFileShareInputSchema)
  .output(UpdateSMBFileShareOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
