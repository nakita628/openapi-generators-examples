import { os } from '@orpc/server'
import { DescribeNamespaceRequestSchema, DescribeNamespaceResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace',
    description:
      "Gets the latest version of the user's namespace and the public version that it is tracking.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DescribeNamespaceRequestSchema)
  .output(DescribeNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
