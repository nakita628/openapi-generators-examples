import { os } from '@orpc/server'
import {
  UpdateInstanceAccessControlAttributeConfigurationRequestSchema,
  UpdateInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration',
    description:
      'Updates the IAM Identity Center identity store attributes that you can use with the IAM Identity Center instance for attributes-based access control (ABAC). When using an external identity provider as an identity source, you can pass attributes through the SAML assertion as an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center replaces the attribute value with the value from the IAM Identity Center identity store. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.',
    successDescription: 'Success',
  })
  .input(UpdateInstanceAccessControlAttributeConfigurationRequestSchema)
  .output(UpdateInstanceAccessControlAttributeConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
