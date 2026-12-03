import { os } from '@orpc/server'
import { GetCorsPolicyInputSchema, GetCorsPolicyOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901GetCorsPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.GetCorsPolicy',
    description:
      '<p>Returns the cross-origin resource sharing (CORS) configuration information that is set for the container.</p> <p>To use this operation, you must have permission to perform the <code>MediaStore:GetCorsPolicy</code> action. By default, the container owner has this permission and can grant it to others.</p>',
    successDescription: 'Success',
  })
  .input(GetCorsPolicyInputSchema)
  .output(GetCorsPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
