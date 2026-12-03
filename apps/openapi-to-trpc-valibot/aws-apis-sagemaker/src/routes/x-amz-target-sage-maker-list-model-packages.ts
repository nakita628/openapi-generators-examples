import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only model packages created after the specified time (timestamp).',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only model packages created before the specified time (timestamp).',
              ),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the model package name. This filter returns only model packages whose name contains the specified string.',
              ),
            ),
          ]),
          ModelApprovalStatus: v.intersect([
            ModelApprovalStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only the model packages with the specified approval status.',
              ),
            ),
          ]),
          ModelPackageGroupName: v.intersect([
            ArnOrNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only model versions that belong to the specified model group.',
              ),
            ),
          ]),
          ModelPackageType: v.intersect([
            ModelPackageTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A filter that returns only the model packages of the specified type. This can be one of the following values.</p> <ul> <li> <p> <code>UNVERSIONED</code> - List only unversioined models. This is the default value if no <code>ModelPackageType</code> is specified.</p> </li> <li> <p> <code>VERSIONED</code> - List only versioned models.</p> </li> <li> <p> <code>BOTH</code> - List both versioned and unversioned models.</p> </li> </ul>',
              ),
            ),
          ]),
          SortBy: v.intersect([
            ModelPackageSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order for the results. The default is <code>Ascending</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListModelPackagesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
