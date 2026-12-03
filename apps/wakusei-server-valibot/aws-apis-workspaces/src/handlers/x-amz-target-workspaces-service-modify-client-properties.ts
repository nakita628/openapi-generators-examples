import { os } from '@orpc/server'
import {
  ModifyClientPropertiesRequestSchema,
  ModifyClientPropertiesResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceModifyClientProperties = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ModifyClientProperties',
    description: 'Modifies the properties of the specified Amazon WorkSpaces clients.',
    successDescription: 'Success',
  })
  .input(ModifyClientPropertiesRequestSchema)
  .output(ModifyClientPropertiesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
