import { os } from '@orpc/server'
import { RemoveTagsInputSchema, RemoveTagsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceRemoveTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.RemoveTags',
    description:
      '<p>Removes tags from an Amazon EMR resource, such as a cluster or Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. </p> <p>The following example removes the stack tag with value Prod from a cluster:</p>',
    successDescription: 'Success',
  })
  .input(RemoveTagsInputSchema)
  .output(RemoveTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
