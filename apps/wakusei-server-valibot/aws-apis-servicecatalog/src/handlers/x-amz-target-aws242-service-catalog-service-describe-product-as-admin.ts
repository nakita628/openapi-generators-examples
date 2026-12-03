import { os } from '@orpc/server'
import {
  DescribeProductAsAdminInputSchema,
  DescribeProductAsAdminOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdmin = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin',
    description:
      'Gets information about the specified product. This operation is run with administrator access.',
    successDescription: 'Success',
  })
  .input(DescribeProductAsAdminInputSchema)
  .output(DescribeProductAsAdminOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
