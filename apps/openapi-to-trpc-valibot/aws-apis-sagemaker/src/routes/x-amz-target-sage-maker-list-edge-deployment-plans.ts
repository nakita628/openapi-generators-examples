import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('Selects edge deployment plans created after this time.'),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('Selects edge deployment plans created before this time.'),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'Selects edge deployment plans that were last updated after this time.',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'Selects edge deployment plans that were last updated before this time.',
              ),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description('Selects edge deployment plans with names containing this name.'),
            ),
          ]),
          DeviceFleetNameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'Selects edge deployment plans with a device fleet name containing this name.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            ListEdgeDeploymentPlansSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The column by which to sort the edge deployment plans. Can be one of <code>NAME</code>, <code>DEVICEFLEETNAME</code>, <code>CREATIONTIME</code>, <code>LASTMODIFIEDTIME</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The direction of the sorting (ascending or descending).'),
            ),
          ]),
        }),
      ),
    )
    .output(ListEdgeDeploymentPlansResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
