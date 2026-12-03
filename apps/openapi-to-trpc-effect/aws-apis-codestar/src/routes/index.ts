import { initTRPC } from '@trpc/server'
import { XAmzTargetCodeStar20170419AssociateTeamMemberRouter } from './x-amz-target-code-star20170419-associate-team-member'
import { XAmzTargetCodeStar20170419CreateProjectRouter } from './x-amz-target-code-star20170419-create-project'
import { XAmzTargetCodeStar20170419CreateUserProfileRouter } from './x-amz-target-code-star20170419-create-user-profile'
import { XAmzTargetCodeStar20170419DeleteProjectRouter } from './x-amz-target-code-star20170419-delete-project'
import { XAmzTargetCodeStar20170419DeleteUserProfileRouter } from './x-amz-target-code-star20170419-delete-user-profile'
import { XAmzTargetCodeStar20170419DescribeProjectRouter } from './x-amz-target-code-star20170419-describe-project'
import { XAmzTargetCodeStar20170419DescribeUserProfileRouter } from './x-amz-target-code-star20170419-describe-user-profile'
import { XAmzTargetCodeStar20170419DisassociateTeamMemberRouter } from './x-amz-target-code-star20170419-disassociate-team-member'
import { XAmzTargetCodeStar20170419ListProjectsRouter } from './x-amz-target-code-star20170419-list-projects'
import { XAmzTargetCodeStar20170419ListResourcesRouter } from './x-amz-target-code-star20170419-list-resources'
import { XAmzTargetCodeStar20170419ListTagsForProjectRouter } from './x-amz-target-code-star20170419-list-tags-for-project'
import { XAmzTargetCodeStar20170419ListTeamMembersRouter } from './x-amz-target-code-star20170419-list-team-members'
import { XAmzTargetCodeStar20170419ListUserProfilesRouter } from './x-amz-target-code-star20170419-list-user-profiles'
import { XAmzTargetCodeStar20170419TagProjectRouter } from './x-amz-target-code-star20170419-tag-project'
import { XAmzTargetCodeStar20170419UntagProjectRouter } from './x-amz-target-code-star20170419-untag-project'
import { XAmzTargetCodeStar20170419UpdateProjectRouter } from './x-amz-target-code-star20170419-update-project'
import { XAmzTargetCodeStar20170419UpdateTeamMemberRouter } from './x-amz-target-code-star20170419-update-team-member'
import { XAmzTargetCodeStar20170419UpdateUserProfileRouter } from './x-amz-target-code-star20170419-update-user-profile'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetCodeStar20170419AssociateTeamMember:
    XAmzTargetCodeStar20170419AssociateTeamMemberRouter,
  XAmzTargetCodeStar20170419CreateProject: XAmzTargetCodeStar20170419CreateProjectRouter,
  XAmzTargetCodeStar20170419CreateUserProfile: XAmzTargetCodeStar20170419CreateUserProfileRouter,
  XAmzTargetCodeStar20170419DeleteProject: XAmzTargetCodeStar20170419DeleteProjectRouter,
  XAmzTargetCodeStar20170419DeleteUserProfile: XAmzTargetCodeStar20170419DeleteUserProfileRouter,
  XAmzTargetCodeStar20170419DescribeProject: XAmzTargetCodeStar20170419DescribeProjectRouter,
  XAmzTargetCodeStar20170419DescribeUserProfile:
    XAmzTargetCodeStar20170419DescribeUserProfileRouter,
  XAmzTargetCodeStar20170419DisassociateTeamMember:
    XAmzTargetCodeStar20170419DisassociateTeamMemberRouter,
  XAmzTargetCodeStar20170419ListProjects: XAmzTargetCodeStar20170419ListProjectsRouter,
  XAmzTargetCodeStar20170419ListResources: XAmzTargetCodeStar20170419ListResourcesRouter,
  XAmzTargetCodeStar20170419ListTagsForProject: XAmzTargetCodeStar20170419ListTagsForProjectRouter,
  XAmzTargetCodeStar20170419ListTeamMembers: XAmzTargetCodeStar20170419ListTeamMembersRouter,
  XAmzTargetCodeStar20170419ListUserProfiles: XAmzTargetCodeStar20170419ListUserProfilesRouter,
  XAmzTargetCodeStar20170419TagProject: XAmzTargetCodeStar20170419TagProjectRouter,
  XAmzTargetCodeStar20170419UntagProject: XAmzTargetCodeStar20170419UntagProjectRouter,
  XAmzTargetCodeStar20170419UpdateProject: XAmzTargetCodeStar20170419UpdateProjectRouter,
  XAmzTargetCodeStar20170419UpdateTeamMember: XAmzTargetCodeStar20170419UpdateTeamMemberRouter,
  XAmzTargetCodeStar20170419UpdateUserProfile: XAmzTargetCodeStar20170419UpdateUserProfileRouter,
})
