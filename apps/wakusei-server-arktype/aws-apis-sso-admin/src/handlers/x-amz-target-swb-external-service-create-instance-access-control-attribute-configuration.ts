import { os } from '@orpc/server'
import {
  CreateInstanceAccessControlAttributeConfigurationRequestSchema,
  CreateInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration',
    description:
      '<p>Enables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance. You can also specify new attributes to add to your ABAC configuration during the enabling process. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.</p> <note> <p>After a successful response, call <code>DescribeInstanceAccessControlAttributeConfiguration</code> to validate that <code>InstanceAccessControlAttributeConfiguration</code> was created.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateInstanceAccessControlAttributeConfigurationRequestSchema)
  .output(CreateInstanceAccessControlAttributeConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
