import { os } from '@orpc/server'
import { type } from 'arktype'
import { AssociationIdSchema, ListAssociationVersionsResultSchema } from '../components'

export const postXAmzTargetAmazonSSMListAssociationVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListAssociationVersions',
    description: 'Retrieves all versions of an association for a specific association ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AssociationId: type(AssociationIdSchema).and(
        type('unknown').describe('The association ID for which you want to view all versions.'),
      ),
    }),
  )
  .output(ListAssociationVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
