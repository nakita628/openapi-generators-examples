import { os } from '@orpc/server'
import { NotifyWhenUploadedInputSchema, NotifyWhenUploadedOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630NotifyWhenUploaded = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded',
    description:
      '<p>Sends you notification through CloudWatch Events when all files written to your file share have been uploaded to S3. Amazon S3.</p> <p>Storage Gateway can send a notification through Amazon CloudWatch Events when all files written to your file share up to that point in time have been uploaded to Amazon S3. These files include files written to the file share up to the time that you make a request for notification. When the upload is done, Storage Gateway sends you notification through an Amazon CloudWatch Event. You can configure CloudWatch Events to send the notification through event targets such as Amazon SNS or Lambda function. This operation is only supported for S3 File Gateways.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-upload-notification">Getting file upload notification</a> in the <i>Storage Gateway User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(NotifyWhenUploadedInputSchema)
  .output(NotifyWhenUploadedOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
