import { os } from '@orpc/server'
import { DescribeAssociationRequestSchema, DescribeAssociationResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeAssociation',
    description:
      'Describes the association for the specified target or managed node. If you created the association by using the <code>Targets</code> parameter, then you must retrieve the association by using the association ID.',
    successDescription: 'Success',
  })
  .input(DescribeAssociationRequestSchema)
  .output(DescribeAssociationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
