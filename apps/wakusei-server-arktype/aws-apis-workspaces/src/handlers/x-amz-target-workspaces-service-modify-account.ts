import { os } from '@orpc/server'
import { ModifyAccountRequestSchema, ModifyAccountResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceModifyAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ModifyAccount',
    description:
      'Modifies the configuration of Bring Your Own License (BYOL) for the specified account.',
    successDescription: 'Success',
  })
  .input(ModifyAccountRequestSchema)
  .output(ModifyAccountResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
