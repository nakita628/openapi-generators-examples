import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSIdentityStoreCreateGroupRouter } from './x-amz-target-aws-identity-store-create-group'
import { XAmzTargetAWSIdentityStoreCreateGroupMembershipRouter } from './x-amz-target-aws-identity-store-create-group-membership'
import { XAmzTargetAWSIdentityStoreCreateUserRouter } from './x-amz-target-aws-identity-store-create-user'
import { XAmzTargetAWSIdentityStoreDeleteGroupRouter } from './x-amz-target-aws-identity-store-delete-group'
import { XAmzTargetAWSIdentityStoreDeleteGroupMembershipRouter } from './x-amz-target-aws-identity-store-delete-group-membership'
import { XAmzTargetAWSIdentityStoreDeleteUserRouter } from './x-amz-target-aws-identity-store-delete-user'
import { XAmzTargetAWSIdentityStoreDescribeGroupRouter } from './x-amz-target-aws-identity-store-describe-group'
import { XAmzTargetAWSIdentityStoreDescribeGroupMembershipRouter } from './x-amz-target-aws-identity-store-describe-group-membership'
import { XAmzTargetAWSIdentityStoreDescribeUserRouter } from './x-amz-target-aws-identity-store-describe-user'
import { XAmzTargetAWSIdentityStoreGetGroupIdRouter } from './x-amz-target-aws-identity-store-get-group-id'
import { XAmzTargetAWSIdentityStoreGetGroupMembershipIdRouter } from './x-amz-target-aws-identity-store-get-group-membership-id'
import { XAmzTargetAWSIdentityStoreGetUserIdRouter } from './x-amz-target-aws-identity-store-get-user-id'
import { XAmzTargetAWSIdentityStoreIsMemberInGroupsRouter } from './x-amz-target-aws-identity-store-is-member-in-groups'
import { XAmzTargetAWSIdentityStoreListGroupMembershipsRouter } from './x-amz-target-aws-identity-store-list-group-memberships'
import { XAmzTargetAWSIdentityStoreListGroupMembershipsForMemberRouter } from './x-amz-target-aws-identity-store-list-group-memberships-for-member'
import { XAmzTargetAWSIdentityStoreListGroupsRouter } from './x-amz-target-aws-identity-store-list-groups'
import { XAmzTargetAWSIdentityStoreListUsersRouter } from './x-amz-target-aws-identity-store-list-users'
import { XAmzTargetAWSIdentityStoreUpdateGroupRouter } from './x-amz-target-aws-identity-store-update-group'
import { XAmzTargetAWSIdentityStoreUpdateUserRouter } from './x-amz-target-aws-identity-store-update-user'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSIdentityStoreCreateGroup: XAmzTargetAWSIdentityStoreCreateGroupRouter,
  XAmzTargetAWSIdentityStoreCreateGroupMembership:
    XAmzTargetAWSIdentityStoreCreateGroupMembershipRouter,
  XAmzTargetAWSIdentityStoreCreateUser: XAmzTargetAWSIdentityStoreCreateUserRouter,
  XAmzTargetAWSIdentityStoreDeleteGroup: XAmzTargetAWSIdentityStoreDeleteGroupRouter,
  XAmzTargetAWSIdentityStoreDeleteGroupMembership:
    XAmzTargetAWSIdentityStoreDeleteGroupMembershipRouter,
  XAmzTargetAWSIdentityStoreDeleteUser: XAmzTargetAWSIdentityStoreDeleteUserRouter,
  XAmzTargetAWSIdentityStoreDescribeGroup: XAmzTargetAWSIdentityStoreDescribeGroupRouter,
  XAmzTargetAWSIdentityStoreDescribeGroupMembership:
    XAmzTargetAWSIdentityStoreDescribeGroupMembershipRouter,
  XAmzTargetAWSIdentityStoreDescribeUser: XAmzTargetAWSIdentityStoreDescribeUserRouter,
  XAmzTargetAWSIdentityStoreGetGroupId: XAmzTargetAWSIdentityStoreGetGroupIdRouter,
  XAmzTargetAWSIdentityStoreGetGroupMembershipId:
    XAmzTargetAWSIdentityStoreGetGroupMembershipIdRouter,
  XAmzTargetAWSIdentityStoreGetUserId: XAmzTargetAWSIdentityStoreGetUserIdRouter,
  XAmzTargetAWSIdentityStoreIsMemberInGroups: XAmzTargetAWSIdentityStoreIsMemberInGroupsRouter,
  XAmzTargetAWSIdentityStoreListGroupMemberships:
    XAmzTargetAWSIdentityStoreListGroupMembershipsRouter,
  XAmzTargetAWSIdentityStoreListGroupMembershipsForMember:
    XAmzTargetAWSIdentityStoreListGroupMembershipsForMemberRouter,
  XAmzTargetAWSIdentityStoreListGroups: XAmzTargetAWSIdentityStoreListGroupsRouter,
  XAmzTargetAWSIdentityStoreListUsers: XAmzTargetAWSIdentityStoreListUsersRouter,
  XAmzTargetAWSIdentityStoreUpdateGroup: XAmzTargetAWSIdentityStoreUpdateGroupRouter,
  XAmzTargetAWSIdentityStoreUpdateUser: XAmzTargetAWSIdentityStoreUpdateUserRouter,
})
