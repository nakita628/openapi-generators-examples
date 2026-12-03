import { os } from '@orpc/server'
import { DeleteCorsPolicyInputSchema, DeleteCorsPolicyOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901DeleteCorsPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy',
    description:
      '<p>Deletes the cross-origin resource sharing (CORS) configuration information that is set for the container.</p> <p>To use this operation, you must have permission to perform the <code>MediaStore:DeleteCorsPolicy</code> action. The container owner has this permission by default and can grant this permission to others.</p>',
    successDescription: 'Success',
  })
  .input(DeleteCorsPolicyInputSchema)
  .output(DeleteCorsPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
