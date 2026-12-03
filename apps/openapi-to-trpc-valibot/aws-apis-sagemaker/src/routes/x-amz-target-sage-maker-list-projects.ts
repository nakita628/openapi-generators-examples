import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListProjectsOutputSchema,
  ProjectEntityNameSchema,
  ProjectSortBySchema,
  ProjectSortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListProjectsRouter = t.router({
  postXAmzTargetSageMakerListProjects: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the projects that were created after a specified time.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the projects that were created before a specified time.',
              ),
            ),
          ]),
          NameContains: v.intersect([
            ProjectEntityNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the projects whose name contains a specified string.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            ProjectSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The field by which to sort results. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            ProjectSortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order for results. The default is <code>Ascending</code>.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListProjectsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
