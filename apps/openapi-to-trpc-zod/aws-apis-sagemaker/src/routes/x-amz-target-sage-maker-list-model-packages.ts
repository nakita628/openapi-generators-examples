import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArnOrNameSchema,
  CreationTimeSchema,
  ListModelPackagesOutputSchema,
  ModelApprovalStatusSchema,
  ModelPackageSortBySchema,
  ModelPackageTypeSchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelPackagesRouter = t.router({
  postXAmzTargetSageMakerListModelPackages: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model packages created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model packages created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the model package name. This filter returns only model packages whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        ModelApprovalStatus: z
          .intersection(
            ModelApprovalStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only the model packages with the specified approval status.',
              }),
          )
          .exactOptional(),
        ModelPackageGroupName: z
          .intersection(
            ArnOrNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model versions that belong to the specified model group.',
              }),
          )
          .exactOptional(),
        ModelPackageType: z
          .intersection(
            ModelPackageTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A filter that returns only the model packages of the specified type. This can be one of the following values.</p> <ul> <li> <p> <code>UNVERSIONED</code> - List only unversioined models. This is the default value if no <code>ModelPackageType</code> is specified.</p> </li> <li> <p> <code>VERSIONED</code> - List only versioned models.</p> </li> <li> <p> <code>BOTH</code> - List both versioned and unversioned models.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ModelPackageSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order for the results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelPackagesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
