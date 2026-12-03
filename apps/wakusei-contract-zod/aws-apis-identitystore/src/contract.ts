import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateGroupMembershipRequestSchema,
  CreateGroupMembershipResponseSchema,
  CreateGroupRequestSchema,
  CreateGroupResponseSchema,
  CreateUserRequestSchema,
  CreateUserResponseSchema,
  DeleteGroupMembershipRequestSchema,
  DeleteGroupMembershipResponseSchema,
  DeleteGroupRequestSchema,
  DeleteGroupResponseSchema,
  DeleteUserRequestSchema,
  DeleteUserResponseSchema,
  DescribeGroupMembershipRequestSchema,
  DescribeGroupMembershipResponseSchema,
  DescribeGroupRequestSchema,
  DescribeGroupResponseSchema,
  DescribeUserRequestSchema,
  DescribeUserResponseSchema,
  FiltersSchema,
  GetGroupIdRequestSchema,
  GetGroupIdResponseSchema,
  GetGroupMembershipIdRequestSchema,
  GetGroupMembershipIdResponseSchema,
  GetUserIdRequestSchema,
  GetUserIdResponseSchema,
  IdentityStoreIdSchema,
  IsMemberInGroupsRequestSchema,
  IsMemberInGroupsResponseSchema,
  ListGroupMembershipsForMemberResponseSchema,
  ListGroupMembershipsResponseSchema,
  ListGroupsResponseSchema,
  ListUsersResponseSchema,
  MemberIdSchema,
  ResourceIdSchema,
  UpdateGroupRequestSchema,
  UpdateGroupResponseSchema,
  UpdateUserRequestSchema,
  UpdateUserResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSIdentityStoreCreateGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.CreateGroup',
      description: 'Creates a group within the specified identity store.',
      successDescription: 'Success',
    })
    .input(CreateGroupRequestSchema)
    .output(CreateGroupResponseSchema),
  postXAmzTargetAWSIdentityStoreCreateGroupMembership: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.CreateGroupMembership',
      description:
        'Creates a relationship between a member and a group. The following identifiers must be specified: <code>GroupId</code>, <code>IdentityStoreId</code>, and <code>MemberId</code>.',
      successDescription: 'Success',
    })
    .input(CreateGroupMembershipRequestSchema)
    .output(CreateGroupMembershipResponseSchema),
  postXAmzTargetAWSIdentityStoreCreateUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.CreateUser',
      description: 'Creates a user within the specified identity store.',
      successDescription: 'Success',
    })
    .input(CreateUserRequestSchema)
    .output(CreateUserResponseSchema),
  postXAmzTargetAWSIdentityStoreDeleteGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.DeleteGroup',
      description: 'Delete a group within an identity store given <code>GroupId</code>.',
      successDescription: 'Success',
    })
    .input(DeleteGroupRequestSchema)
    .output(DeleteGroupResponseSchema),
  postXAmzTargetAWSIdentityStoreDeleteGroupMembership: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership',
      description: 'Delete a membership within a group given <code>MembershipId</code>.',
      successDescription: 'Success',
    })
    .input(DeleteGroupMembershipRequestSchema)
    .output(DeleteGroupMembershipResponseSchema),
  postXAmzTargetAWSIdentityStoreDeleteUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.DeleteUser',
      description: 'Deletes a user within an identity store given <code>UserId</code>.',
      successDescription: 'Success',
    })
    .input(DeleteUserRequestSchema)
    .output(DeleteUserResponseSchema),
  postXAmzTargetAWSIdentityStoreDescribeGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.DescribeGroup',
      description:
        'Retrieves the group metadata and attributes from <code>GroupId</code> in an identity store.',
      successDescription: 'Success',
    })
    .input(DescribeGroupRequestSchema)
    .output(DescribeGroupResponseSchema),
  postXAmzTargetAWSIdentityStoreDescribeGroupMembership: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership',
      description:
        'Retrieves membership metadata and attributes from <code>MembershipId</code> in an identity store.',
      successDescription: 'Success',
    })
    .input(DescribeGroupMembershipRequestSchema)
    .output(DescribeGroupMembershipResponseSchema),
  postXAmzTargetAWSIdentityStoreDescribeUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.DescribeUser',
      description:
        'Retrieves the user metadata and attributes from the <code>UserId</code> in an identity store.',
      successDescription: 'Success',
    })
    .input(DescribeUserRequestSchema)
    .output(DescribeUserResponseSchema),
  postXAmzTargetAWSIdentityStoreGetGroupId: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.GetGroupId',
      description: 'Retrieves <code>GroupId</code> in an identity store.',
      successDescription: 'Success',
    })
    .input(GetGroupIdRequestSchema)
    .output(GetGroupIdResponseSchema),
  postXAmzTargetAWSIdentityStoreGetGroupMembershipId: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId',
      description: 'Retrieves the <code>MembershipId</code> in an identity store.',
      successDescription: 'Success',
    })
    .input(GetGroupMembershipIdRequestSchema)
    .output(GetGroupMembershipIdResponseSchema),
  postXAmzTargetAWSIdentityStoreGetUserId: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.GetUserId',
      description: 'Retrieves the <code>UserId</code> in an identity store.',
      successDescription: 'Success',
    })
    .input(GetUserIdRequestSchema)
    .output(GetUserIdResponseSchema),
  postXAmzTargetAWSIdentityStoreIsMemberInGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.IsMemberInGroups',
      description:
        "Checks the user's membership in all requested groups and returns if the member exists in all queried groups.",
      successDescription: 'Success',
    })
    .input(IsMemberInGroupsRequestSchema)
    .output(IsMemberInGroupsResponseSchema),
  postXAmzTargetAWSIdentityStoreListGroupMemberships: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.ListGroupMemberships',
      description:
        'For the specified group in the specified identity store, returns the list of all <code>GroupMembership</code> objects and returns results in paginated form.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IdentityStoreId: z.intersection(
          IdentityStoreIdSchema,
          z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
        ),
        GroupId: z.intersection(
          ResourceIdSchema,
          z.any().meta({ description: 'The identifier for a group in the identity store.' }),
        ),
      }),
    )
    .output(ListGroupMembershipsResponseSchema),
  postXAmzTargetAWSIdentityStoreListGroupMembershipsForMember: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember',
      description:
        'For the specified member in the specified identity store, returns the list of all <code>GroupMembership</code> objects and returns results in paginated form.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IdentityStoreId: z.intersection(
          IdentityStoreIdSchema,
          z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
        ),
        MemberId: z.intersection(
          MemberIdSchema,
          z
            .any()
            .meta({
              description:
                'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
            }),
        ),
      }),
    )
    .output(ListGroupMembershipsForMemberResponseSchema),
  postXAmzTargetAWSIdentityStoreListGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.ListGroups',
      description:
        'Lists all groups in the identity store. Returns a paginated list of complete <code>Group</code> objects. Filtering for a <code>Group</code> by the <code>DisplayName</code> attribute is deprecated. Instead, use the <code>GetGroupId</code> API action.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IdentityStoreId: z.intersection(
          IdentityStoreIdSchema,
          z
            .any()
            .meta({
              description:
                'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
            }),
        ),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests.Using filters with ListGroups API is deprecated, please use GetGroupId API instead.',
                deprecated: true,
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListGroupsResponseSchema),
  postXAmzTargetAWSIdentityStoreListUsers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.ListUsers',
      description:
        'Lists all users in the identity store. Returns a paginated list of complete <code>User</code> objects. Filtering for a <code>User</code> by the <code>UserName</code> attribute is deprecated. Instead, use the <code>GetUserId</code> API action.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IdentityStoreId: z.intersection(
          IdentityStoreIdSchema,
          z
            .any()
            .meta({
              description:
                'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
            }),
        ),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests. Using filters with ListUsers API is deprecated, please use GetGroupId API instead.',
                deprecated: true,
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListUsersResponseSchema),
  postXAmzTargetAWSIdentityStoreUpdateGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.UpdateGroup',
      description:
        'For the specified group in the specified identity store, updates the group metadata and attributes.',
      successDescription: 'Success',
    })
    .input(UpdateGroupRequestSchema)
    .output(UpdateGroupResponseSchema),
  postXAmzTargetAWSIdentityStoreUpdateUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIdentityStore.UpdateUser',
      description:
        'For the specified user in the specified identity store, updates the user metadata and attributes.',
      successDescription: 'Success',
    })
    .input(UpdateUserRequestSchema)
    .output(UpdateUserResponseSchema),
}
