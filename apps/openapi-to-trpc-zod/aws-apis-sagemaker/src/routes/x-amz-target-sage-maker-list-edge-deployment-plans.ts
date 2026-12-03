import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListEdgeDeploymentPlansResponseSchema,
  ListEdgeDeploymentPlansSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListEdgeDeploymentPlansRouter = t.router({
  postXAmzTargetSageMakerListEdgeDeploymentPlans: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Selects edge deployment plans created after this time.' }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({ description: 'Selects edge deployment plans created before this time.' }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Selects edge deployment plans that were last updated after this time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Selects edge deployment plans that were last updated before this time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description: 'Selects edge deployment plans with names containing this name.',
              }),
          )
          .exactOptional(),
        DeviceFleetNameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'Selects edge deployment plans with a device fleet name containing this name.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListEdgeDeploymentPlansSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The column by which to sort the edge deployment plans. Can be one of <code>NAME</code>, <code>DEVICEFLEETNAME</code>, <code>CREATIONTIME</code>, <code>LASTMODIFIEDTIME</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({ description: 'The direction of the sorting (ascending or descending).' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEdgeDeploymentPlansResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
