import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationIdSchema, ListAssociationVersionsResultSchema } from '../components'

export const postXAmzTargetAmazonSSMListAssociationVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListAssociationVersions',
    description: 'Retrieves all versions of an association for a specific association ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AssociationId: z.intersection(
        AssociationIdSchema,
        z
          .any()
          .meta({ description: 'The association ID for which you want to view all versions.' }),
      ),
    }),
  )
  .output(ListAssociationVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
