import { os } from '@orpc/server'
import { DescribeProductInputSchema, DescribeProductOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct',
    description:
      '<p>Gets information about the specified product.</p> <note> <p> Running this operation with administrator access results in a failure. <a>DescribeProductAsAdmin</a> should be used instead. </p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeProductInputSchema)
  .output(DescribeProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
