import { os } from '@orpc/server'
import {
  DeprovisionByoipCidrRequestSchema,
  DeprovisionByoipCidrResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidr = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr',
    description:
      '<p>Releases the specified address range that you provisioned to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool. </p> <p>Before you can release an address range, you must stop advertising it by using <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/WithdrawByoipCidr.html">WithdrawByoipCidr</a> and you must not have any accelerators that are using static IP addresses allocated from its address range. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(DeprovisionByoipCidrRequestSchema)
  .output(DeprovisionByoipCidrResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
