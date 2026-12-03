import { os } from '@orpc/server'
import { DeleteSubnetGroupRequestSchema, DeleteSubnetGroupResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3DeleteSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup',
    description:
      '<p>Deletes a subnet group.</p> <note> <p>You cannot delete a subnet group if it is associated with any DAX clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteSubnetGroupRequestSchema)
  .output(DeleteSubnetGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
