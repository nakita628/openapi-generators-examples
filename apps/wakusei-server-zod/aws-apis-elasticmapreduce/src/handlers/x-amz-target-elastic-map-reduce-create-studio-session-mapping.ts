import { os } from '@orpc/server'
import { CreateStudioSessionMappingInputSchema } from '../components'

export const postXAmzTargetElasticMapReduceCreateStudioSessionMapping = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping',
    description:
      'Maps a user or group to the Amazon EMR Studio specified by <code>StudioId</code>, and applies a session policy to refine Studio permissions for that user or group. Use <code>CreateStudioSessionMapping</code> to assign users to a Studio when you use IAM Identity Center authentication. For instructions on how to assign users to a Studio when you use IAM authentication, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-studio-manage-users.html#emr-studio-assign-users-groups">Assign a user or group to your EMR Studio</a>.',
    successDescription: 'Success',
  })
  .input(CreateStudioSessionMappingInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
