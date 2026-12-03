import { os } from '@orpc/server'
import { ProvisionByoipCidrRequestSchema, ProvisionByoipCidrResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidr = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr',
    description:
      '<p>Provisions an IP address range to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and creates a corresponding address pool. After the address range is provisioned, it is ready to be advertised using <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/AdvertiseByoipCidr.html"> AdvertiseByoipCidr</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(ProvisionByoipCidrRequestSchema)
  .output(ProvisionByoipCidrResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
