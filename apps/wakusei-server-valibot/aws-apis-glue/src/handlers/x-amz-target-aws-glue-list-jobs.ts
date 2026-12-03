import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListJobsResponseSchema, TagsMapSchema } from '../components'

export const postXAmzTargetAWSGlueListJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListJobs',
    description:
      '<p>Retrieves the names of all job resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(v.any(), v.description('Specifies to return only these tagged resources.')),
        ]),
      ),
    }),
  )
  .output(ListJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
