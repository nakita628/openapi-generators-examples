import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssociationIdSchema, ListAssociationVersionsResultSchema } from '../components'

export const postXAmzTargetAmazonSSMListAssociationVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListAssociationVersions',
    description: 'Retrieves all versions of an association for a specific association ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(
          v.any(),
          v.description('The association ID for which you want to view all versions.'),
        ),
      ]),
    }),
  )
  .output(ListAssociationVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
