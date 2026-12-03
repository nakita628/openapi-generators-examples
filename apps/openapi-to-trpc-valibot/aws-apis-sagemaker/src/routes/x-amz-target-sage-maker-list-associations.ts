import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetSageMakerListAssociationsRouter = t.router({
  postXAmzTargetSageMakerListAssociations: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SourceArn: v.intersect([
            AssociationEntityArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only associations with the specified source ARN.',
              ),
            ),
          ]),
          DestinationArn: v.intersect([
            AssociationEntityArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only associations with the specified destination Amazon Resource Name (ARN).',
              ),
            ),
          ]),
          SourceType: v.intersect([
            String256Schema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only associations with the specified source type.',
              ),
            ),
          ]),
          DestinationType: v.intersect([
            String256Schema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only associations with the specified destination type.',
              ),
            ),
          ]),
          AssociationType: v.intersect([
            AssociationEdgeTypeSchema,
            v.pipe(
              v.any(),
              v.description('A filter that returns only associations of the specified type.'),
            ),
          ]),
          CreatedAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only associations created on or after the specified time.',
              ),
            ),
          ]),
          CreatedBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only associations created on or before the specified time.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            SortAssociationsBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The property used to sort results. The default value is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order. The default value is <code>Descending</code>.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListAssociationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
