import { os } from '@orpc/server'
import { GetContainerLogRequestSchema, GetContainerLogResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetContainerLog = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetContainerLog',
    description:
      '<p>Returns the log events of a container of your Amazon Lightsail container service.</p> <p>If your container service has more than one node (i.e., a scale greater than 1), then the log events that are returned for the specified container are merged from all nodes on your container service.</p> <note> <p>Container logs are retained for a certain amount of time. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/lightsail.html">Amazon Lightsail endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetContainerLogRequestSchema)
  .output(GetContainerLogResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
