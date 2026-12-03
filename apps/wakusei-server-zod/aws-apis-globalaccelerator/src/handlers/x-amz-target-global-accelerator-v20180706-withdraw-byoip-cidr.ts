import { os } from '@orpc/server'
import { WithdrawByoipCidrRequestSchema, WithdrawByoipCidrResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidr = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr',
    description:
      '<p>Stops advertising an address range that is provisioned as an address pool. You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>It can take a few minutes before traffic to the specified addresses stops routing to Amazon Web Services because of propagation delays.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(WithdrawByoipCidrRequestSchema)
  .output(WithdrawByoipCidrResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
