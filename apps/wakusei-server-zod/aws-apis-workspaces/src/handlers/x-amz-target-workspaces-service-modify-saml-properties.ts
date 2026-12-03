import { os } from '@orpc/server'
import { ModifySamlPropertiesRequestSchema, ModifySamlPropertiesResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceModifySamlProperties = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ModifySamlProperties',
    description:
      'Modifies multiple properties related to SAML 2.0 authentication, including the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
    successDescription: 'Success',
  })
  .input(ModifySamlPropertiesRequestSchema)
  .output(ModifySamlPropertiesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
