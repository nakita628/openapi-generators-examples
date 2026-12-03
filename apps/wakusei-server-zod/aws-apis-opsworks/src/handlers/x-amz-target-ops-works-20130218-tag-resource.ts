import { os } from '@orpc/server'
import { TagResourceRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.TagResource',
    description:
      'Apply cost-allocation tags to a specified stack or layer in AWS OpsWorks Stacks. For more information about how tagging works, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/tagging.html">Tags</a> in the AWS OpsWorks User Guide.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
