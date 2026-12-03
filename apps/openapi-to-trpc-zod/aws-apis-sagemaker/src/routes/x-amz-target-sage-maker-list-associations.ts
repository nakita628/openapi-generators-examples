import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SourceArn: z
          .intersection(
            AssociationEntityArnSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations with the specified source ARN.',
              }),
          )
          .exactOptional(),
        DestinationArn: z
          .intersection(
            AssociationEntityArnSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations with the specified destination Amazon Resource Name (ARN).',
              }),
          )
          .exactOptional(),
        SourceType: z
          .intersection(
            String256Schema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations with the specified source type.',
              }),
          )
          .exactOptional(),
        DestinationType: z
          .intersection(
            String256Schema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations with the specified destination type.',
              }),
          )
          .exactOptional(),
        AssociationType: z
          .intersection(
            AssociationEdgeTypeSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only associations of the specified type.',
              }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations created on or after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations created on or before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortAssociationsBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAssociationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
