import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateEnvironmentEC2RequestSchema,
  CreateEnvironmentEC2ResultSchema,
  CreateEnvironmentMembershipRequestSchema,
  CreateEnvironmentMembershipResultSchema,
  DeleteEnvironmentMembershipRequestSchema,
  DeleteEnvironmentMembershipResultSchema,
  DeleteEnvironmentRequestSchema,
  DeleteEnvironmentResultSchema,
  DescribeEnvironmentMembershipsResultSchema,
  DescribeEnvironmentStatusRequestSchema,
  DescribeEnvironmentStatusResultSchema,
  DescribeEnvironmentsRequestSchema,
  DescribeEnvironmentsResultSchema,
  EnvironmentIdSchema,
  ListEnvironmentsResultSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  PermissionsListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateEnvironmentMembershipRequestSchema,
  UpdateEnvironmentMembershipResultSchema,
  UpdateEnvironmentRequestSchema,
  UpdateEnvironmentResultSchema,
  UserArnSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2',
      description:
        'Creates an Cloud9 development environment, launches an Amazon Elastic Compute Cloud (Amazon EC2) instance, and then connects from the instance to the environment.',
      successDescription: 'Success',
    })
    .input(CreateEnvironmentEC2RequestSchema)
    .output(CreateEnvironmentEC2ResultSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembership: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership',
      description: 'Adds an environment member to an Cloud9 development environment.',
      successDescription: 'Success',
    })
    .input(CreateEnvironmentMembershipRequestSchema)
    .output(CreateEnvironmentMembershipResultSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment',
      description:
        'Deletes an Cloud9 development environment. If an Amazon EC2 instance is connected to the environment, also terminates the instance.',
      successDescription: 'Success',
    })
    .input(DeleteEnvironmentRequestSchema)
    .output(DeleteEnvironmentResultSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembership: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership',
      description: 'Deletes an environment member from a development environment.',
      successDescription: 'Success',
    })
    .input(DeleteEnvironmentMembershipRequestSchema)
    .output(DeleteEnvironmentMembershipResultSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
      description:
        'Gets information about environment members for an Cloud9 development environment.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        userArn: z
          .intersection(
            UserArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of an individual environment member to get information about. If no value is specified, information about all environment members are returned.',
              }),
          )
          .exactOptional(),
        environmentId: z
          .intersection(
            EnvironmentIdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the environment to get environment member information about.',
              }),
          )
          .exactOptional(),
        permissions: z
          .intersection(
            PermissionsListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The type of environment member permissions to get information about. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul> <p>If no value is specified, information about all environment members are returned.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeEnvironmentMembershipsResultSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus',
      description: 'Gets status information for an Cloud9 development environment.',
      successDescription: 'Success',
    })
    .input(DescribeEnvironmentStatusRequestSchema)
    .output(DescribeEnvironmentStatusResultSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments',
      description: 'Gets information about Cloud9 development environments.',
      successDescription: 'Success',
    })
    .input(DescribeEnvironmentsRequestSchema)
    .output(DescribeEnvironmentsResultSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments',
      description: 'Gets a list of Cloud9 development environment identifiers.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListEnvironmentsResultSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource',
      description: 'Gets a list of the tags associated with an Cloud9 development environment.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource',
      description:
        '<p>Adds tags to an Cloud9 development environment.</p> <important> <p>Tags that you add to an Cloud9 environment by using this method will NOT be automatically propagated to underlying resources.</p> </important>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource',
      description: 'Removes tags from an Cloud9 development environment.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment',
      description: 'Changes the settings of an existing Cloud9 development environment.',
      successDescription: 'Success',
    })
    .input(UpdateEnvironmentRequestSchema)
    .output(UpdateEnvironmentResultSchema),
  postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembership: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership',
      description:
        'Changes the settings of an existing environment member for an Cloud9 development environment.',
      successDescription: 'Success',
    })
    .input(UpdateEnvironmentMembershipRequestSchema)
    .output(UpdateEnvironmentMembershipResultSchema),
}
