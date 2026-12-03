import { os } from '@orpc/server'
import { DeleteNamespaceRequestSchema, DeleteNamespaceResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace',
    description:
      'Deletes the specified namespace. This action deletes all of the entities in the namespace. Delete the systems and flows that use entities in the namespace before performing this action. This action takes no request parameters.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DeleteNamespaceRequestSchema)
  .output(DeleteNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
