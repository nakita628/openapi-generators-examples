import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AssociationEdgeTypeSchema,
  AssociationEntityArnSchema,
  ListAssociationsResponseSchema,
  SortAssociationsBySchema,
  SortOrderSchema,
  String256Schema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListAssociations',
    description: 'Lists the associations in your account and their properties.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SourceArn: v.optional(
        v.intersect([
          AssociationEntityArnSchema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only associations with the specified source ARN.'),
          ),
        ]),
      ),
      DestinationArn: v.optional(
        v.intersect([
          AssociationEntityArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only associations with the specified destination Amazon Resource Name (ARN).',
            ),
          ),
        ]),
      ),
      SourceType: v.optional(
        v.intersect([
          String256Schema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only associations with the specified source type.',
            ),
          ),
        ]),
      ),
      DestinationType: v.optional(
        v.intersect([
          String256Schema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only associations with the specified destination type.',
            ),
          ),
        ]),
      ),
      AssociationType: v.optional(
        v.intersect([
          AssociationEdgeTypeSchema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only associations of the specified type.'),
          ),
        ]),
      ),
      CreatedAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only associations created on or after the specified time.',
            ),
          ),
        ]),
      ),
      CreatedBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only associations created on or before the specified time.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortAssociationsBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The property used to sort results. The default value is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order. The default value is <code>Descending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
