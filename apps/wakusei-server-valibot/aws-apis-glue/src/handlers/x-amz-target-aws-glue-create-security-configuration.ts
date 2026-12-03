import { os } from '@orpc/server'
import {
  CreateSecurityConfigurationRequestSchema,
  CreateSecurityConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueCreateSecurityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateSecurityConfiguration',
    description:
      'Creates a new security configuration. A security configuration is a set of security properties that can be used by Glue. You can use a security configuration to encrypt data at rest. For information about using security configurations in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/encryption-security-configuration.html">Encrypting Data Written by Crawlers, Jobs, and Development Endpoints</a>.',
    successDescription: 'Success',
  })
  .input(CreateSecurityConfigurationRequestSchema)
  .output(CreateSecurityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
