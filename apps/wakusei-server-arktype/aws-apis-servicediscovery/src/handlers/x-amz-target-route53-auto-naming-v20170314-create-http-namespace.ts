import { os } from '@orpc/server'
import { CreateHttpNamespaceRequestSchema, CreateHttpNamespaceResponseSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace',
    description:
      '<p>Creates an HTTP namespace. Service instances registered using an HTTP namespace can be discovered using a <code>DiscoverInstances</code> request but can\'t be discovered using DNS.</p> <p>For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(CreateHttpNamespaceRequestSchema)
  .output(CreateHttpNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
