import { os } from '@orpc/server'
import {
  DeleteInstanceAccessControlAttributeConfigurationRequestSchema,
  DeleteInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration',
    description:
      'Disables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance and deletes all of the attribute mappings that have been configured. Once deleted, any attributes that are received from an identity source and any custom attributes you have previously configured will not be passed. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.',
    successDescription: 'Success',
  })
  .input(DeleteInstanceAccessControlAttributeConfigurationRequestSchema)
  .output(DeleteInstanceAccessControlAttributeConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
