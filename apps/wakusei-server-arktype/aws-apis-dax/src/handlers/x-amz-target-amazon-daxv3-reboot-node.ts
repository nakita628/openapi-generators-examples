import { os } from '@orpc/server'
import { RebootNodeRequestSchema, RebootNodeResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3RebootNode = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.RebootNode',
    description:
      '<p>Reboots a single node of a DAX cluster. The reboot action takes place as soon as possible. During the reboot, the node status is set to REBOOTING.</p> <note> <p> <code>RebootNode</code> restarts the DAX engine process and does not remove the contents of the cache. </p> </note>',
    successDescription: 'Success',
  })
  .input(RebootNodeRequestSchema)
  .output(RebootNodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
