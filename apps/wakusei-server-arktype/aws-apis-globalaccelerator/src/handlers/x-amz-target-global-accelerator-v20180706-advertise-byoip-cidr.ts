import { os } from '@orpc/server'
import { AdvertiseByoipCidrRequestSchema, AdvertiseByoipCidrResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidr = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr',
    description:
      '<p>Advertises an IPv4 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP). It can take a few minutes before traffic to the specified addresses starts routing to Amazon Web Services because of propagation delays. </p> <p>To stop advertising the BYOIP address range, use <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/WithdrawByoipCidr.html"> WithdrawByoipCidr</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(AdvertiseByoipCidrRequestSchema)
  .output(AdvertiseByoipCidrResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
