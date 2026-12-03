import { os } from '@orpc/server'
import { type } from 'arktype'
import { TextOperationResultSchema } from '../components'

export const getTextOperationsOperationId = os
  .route({
    method: 'GET',
    path: '/textOperations/{operationId}',
    description:
      "This interface is used for getting text operation result. The URL to this interface should be retrieved from 'Operation-Location' field returned from Recognize Text interface.",
    successDescription: 'Returns the operation status.',
  })
  .input(type({ operationId: type('string') }))
  .output(TextOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
