import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApplicationNameSchema,
  ApplicationRevisionSortBySchema,
  ListApplicationRevisionsOutputSchema,
  ListStateFilterActionSchema,
  S3BucketSchema,
  S3KeySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListApplicationRevisionsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListApplicationRevisions: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        applicationName: z.intersection(
          ApplicationNameSchema,
          z
            .any()
            .meta({
              description:
                ' The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account. ',
            }),
        ),
        sortBy: z
          .intersection(
            ApplicationRevisionSortBySchema,
            z
              .any()
              .meta({
                description:
                  '<p>The column name to use to sort the list results:</p> <ul> <li> <p> <code>registerTime</code>: Sort by the time the revisions were registered with CodeDeploy.</p> </li> <li> <p> <code>firstUsedTime</code>: Sort by the time the revisions were first used in a deployment.</p> </li> <li> <p> <code>lastUsedTime</code>: Sort by the time the revisions were last used in a deployment.</p> </li> </ul> <p> If not specified or set to null, the results are returned in an arbitrary order. </p>',
              }),
          )
          .exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p> The order in which to sort the list results: </p> <ul> <li> <p> <code>ascending</code>: ascending order.</p> </li> <li> <p> <code>descending</code>: descending order.</p> </li> </ul> <p>If not specified, the results are sorted in ascending order.</p> <p>If set to null, the results are sorted in an arbitrary order.</p>',
              }),
          )
          .exactOptional(),
        s3Bucket: z
          .intersection(
            S3BucketSchema,
            z
              .any()
              .meta({
                description:
                  "<p> An Amazon S3 bucket name to limit the search for revisions. </p> <p> If set to null, all of the user's buckets are searched. </p>",
              }),
          )
          .exactOptional(),
        s3KeyPrefix: z
          .intersection(
            S3KeySchema,
            z
              .any()
              .meta({
                description:
                  ' A key prefix for the set of Amazon S3 objects to limit the search for revisions. ',
              }),
          )
          .exactOptional(),
        deployed: z
          .intersection(
            ListStateFilterActionSchema,
            z
              .any()
              .meta({
                description:
                  '<p> Whether to list revisions based on whether the revision is the target revision of a deployment group: </p> <ul> <li> <p> <code>include</code>: List revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>exclude</code>: Do not list revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>ignore</code>: List all revisions.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListApplicationRevisionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
