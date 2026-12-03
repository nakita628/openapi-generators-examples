import { os } from '@orpc/server'
import { DeleteTagsInputSchema, DeleteTagsOutputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteTags',
    description:
      "<p>Deletes the specified tags from an SageMaker resource.</p> <p>To list a resource's tags, use the <code>ListTags</code> API. </p> <note> <p>When you call this API to delete tags from a hyperparameter tuning job, the deleted tags are not removed from training jobs that the hyperparameter tuning job launched before you called this API.</p> </note> <note> <p>When you call this API to delete tags from a SageMaker Studio Domain or User Profile, the deleted tags are not removed from Apps that the SageMaker Studio Domain or User Profile launched before you called this API.</p> </note>",
    successDescription: 'Success',
  })
  .input(DeleteTagsInputSchema)
  .output(DeleteTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
