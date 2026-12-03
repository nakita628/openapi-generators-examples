import { os } from '@orpc/server'
import { CreateAliasRequestSchema, CreateAliasResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceCreateAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.CreateAlias',
    description: 'Adds an alias to the set of a given member (user or group) of WorkMail.',
    successDescription: 'Success',
  })
  .input(CreateAliasRequestSchema)
  .output(CreateAliasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
