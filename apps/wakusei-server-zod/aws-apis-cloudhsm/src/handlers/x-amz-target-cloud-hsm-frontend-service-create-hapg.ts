import { os } from '@orpc/server'
import { CreateHapgRequestSchema, CreateHapgResponseSchema } from '../components'

export const postXAmzTargetCloudHsmFrontendServiceCreateHapg = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CloudHsmFrontendService.CreateHapg',
    description:
      '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Creates a high-availability partition group. A high-availability partition group is a group of partitions that spans multiple physical HSMs.</p>',
    successDescription: 'Success',
  })
  .input(CreateHapgRequestSchema)
  .output(CreateHapgResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
