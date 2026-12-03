import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssociationExecutionIdSchema,
  AssociationExecutionTargetsFilterListSchema,
  AssociationIdSchema,
  DescribeAssociationExecutionTargetsResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeAssociationExecutionTargets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
    description: 'Views information about a specific execution of a specific association.',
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
          .meta({
            description:
              'The association ID that includes the execution for which you want to view details.',
          }),
      ),
      ExecutionId: z.intersection(
        AssociationExecutionIdSchema,
        z.any().meta({ description: 'The execution ID for which you want to view details.' }),
      ),
      Filters: z
        .intersection(
          AssociationExecutionTargetsFilterListSchema,
          z
            .any()
            .meta({
              description:
                '<p>Filters for the request. You can specify the following filters and values.</p> <p>Status (EQUAL)</p> <p>ResourceId (EQUAL)</p> <p>ResourceType (EQUAL)</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeAssociationExecutionTargetsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
