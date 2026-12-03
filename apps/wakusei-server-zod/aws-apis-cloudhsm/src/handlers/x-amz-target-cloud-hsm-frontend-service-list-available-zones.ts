import { os } from '@orpc/server'
import { ListAvailableZonesRequestSchema, ListAvailableZonesResponseSchema } from '../components'

export const postXAmzTargetCloudHsmFrontendServiceListAvailableZones = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones',
    description:
      '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Lists the Availability Zones that have available AWS CloudHSM capacity.</p>',
    successDescription: 'Success',
  })
  .input(ListAvailableZonesRequestSchema)
  .output(ListAvailableZonesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
