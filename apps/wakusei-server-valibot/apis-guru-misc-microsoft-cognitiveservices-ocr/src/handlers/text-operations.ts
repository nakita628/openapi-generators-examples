import { os } from '@orpc/server'
import * as v from 'valibot'
import { TextOperationResultSchema } from '../components'

export const getTextOperationsOperationId = os
  .route({
    method: 'GET',
    path: '/textOperations/{operationId}',
    description:
      "This interface is used for getting text operation result. The URL to this interface should be retrieved from 'Operation-Location' field returned from Recognize Text interface.",
    successDescription: 'Returns the operation status.',
  })
  .input(v.object({ operationId: v.string() }))
  .output(TextOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
