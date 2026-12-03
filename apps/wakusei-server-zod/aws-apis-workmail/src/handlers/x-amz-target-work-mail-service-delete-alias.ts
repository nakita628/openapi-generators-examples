import { os } from '@orpc/server'
import { DeleteAliasRequestSchema, DeleteAliasResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceDeleteAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteAlias',
    description: 'Remove one or more specified aliases from a set of aliases for a given user.',
    successDescription: 'Success',
  })
  .input(DeleteAliasRequestSchema)
  .output(DeleteAliasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
