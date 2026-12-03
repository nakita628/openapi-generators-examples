import { os } from '@orpc/server'
import {
  ModifyCertificateBasedAuthPropertiesRequestSchema,
  ModifyCertificateBasedAuthPropertiesResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceModifyCertificateBasedAuthProperties = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties',
    description:
      'Modifies the properties of the certificate-based authentication you want to use with your WorkSpaces.',
    successDescription: 'Success',
  })
  .input(ModifyCertificateBasedAuthPropertiesRequestSchema)
  .output(ModifyCertificateBasedAuthPropertiesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
