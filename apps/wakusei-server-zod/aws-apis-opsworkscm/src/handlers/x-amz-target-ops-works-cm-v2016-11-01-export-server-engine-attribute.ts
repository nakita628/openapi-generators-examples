import { os } from '@orpc/server'
import {
  ExportServerEngineAttributeRequestSchema,
  ExportServerEngineAttributeResponseSchema,
} from '../components'

export const postXAmzTargetOpsWorksCMV20161101ExportServerEngineAttribute = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute',
    description:
      '<p> Exports a specified server engine attribute as a base64-encoded string. For example, you can export user data that you can use in EC2 to associate nodes with a server. </p> <p> This operation is synchronous. </p> <p> A <code>ValidationException</code> is raised when parameters of the request are not valid. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. An <code>InvalidStateException</code> is thrown when the server is in any of the following states: CREATING, TERMINATED, FAILED or DELETING. </p>',
    successDescription: 'Success',
  })
  .input(ExportServerEngineAttributeRequestSchema)
  .output(ExportServerEngineAttributeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
