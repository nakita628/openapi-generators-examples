import { os } from '@orpc/server'
import { AddTagsInputSchema, AddTagsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceAddTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.AddTags',
    description:
      'Adds tags to an Amazon EMR resource, such as a cluster or an Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
    successDescription: 'Success',
  })
  .input(AddTagsInputSchema)
  .output(AddTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
