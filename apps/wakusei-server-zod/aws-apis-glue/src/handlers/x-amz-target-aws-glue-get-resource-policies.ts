import { os } from '@orpc/server'
import * as z from 'zod'
import { GetResourcePoliciesResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetResourcePolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetResourcePolicies',
    description:
      "<p>Retrieves the resource policies set on individual resources by Resource Access Manager during cross-account permission grants. Also retrieves the Data Catalog resource policy.</p> <p>If you enabled metadata encryption in Data Catalog settings, and you do not have permission on the KMS key, the operation can't return the Data Catalog resource policy.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(GetResourcePoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
