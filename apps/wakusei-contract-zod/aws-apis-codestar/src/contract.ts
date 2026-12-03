import { oc } from '@orpc/contract'
import {
  AssociateTeamMemberRequestSchema,
  AssociateTeamMemberResultSchema,
  CreateProjectRequestSchema,
  CreateProjectResultSchema,
  CreateUserProfileRequestSchema,
  CreateUserProfileResultSchema,
  DeleteProjectRequestSchema,
  DeleteProjectResultSchema,
  DeleteUserProfileRequestSchema,
  DeleteUserProfileResultSchema,
  DescribeProjectRequestSchema,
  DescribeProjectResultSchema,
  DescribeUserProfileRequestSchema,
  DescribeUserProfileResultSchema,
  DisassociateTeamMemberRequestSchema,
  DisassociateTeamMemberResultSchema,
  ListProjectsRequestSchema,
  ListProjectsResultSchema,
  ListResourcesRequestSchema,
  ListResourcesResultSchema,
  ListTagsForProjectRequestSchema,
  ListTagsForProjectResultSchema,
  ListTeamMembersRequestSchema,
  ListTeamMembersResultSchema,
  ListUserProfilesRequestSchema,
  ListUserProfilesResultSchema,
  TagProjectRequestSchema,
  TagProjectResultSchema,
  UntagProjectRequestSchema,
  UntagProjectResultSchema,
  UpdateProjectRequestSchema,
  UpdateProjectResultSchema,
  UpdateTeamMemberRequestSchema,
  UpdateTeamMemberResultSchema,
  UpdateUserProfileRequestSchema,
  UpdateUserProfileResultSchema,
} from './components'

export const contract = {
  postXAmzTargetCodeStar20170419AssociateTeamMember: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.AssociateTeamMember',
      description: 'Adds an IAM user to the team for an AWS CodeStar project.',
      successDescription: 'Success',
    })
    .input(AssociateTeamMemberRequestSchema)
    .output(AssociateTeamMemberResultSchema),
  postXAmzTargetCodeStar20170419CreateProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.CreateProject',
      description:
        'Creates a project, including project resources. This action creates a project based on a submitted project request. A set of source code files and a toolchain template file can be included with the project request. If these are not provided, an empty project is created.',
      successDescription: 'Success',
    })
    .input(CreateProjectRequestSchema)
    .output(CreateProjectResultSchema),
  postXAmzTargetCodeStar20170419CreateUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.CreateUserProfile',
      description:
        "Creates a profile for a user that includes user preferences, such as the display name and email address assocciated with the user, in AWS CodeStar. The user profile is not project-specific. Information in the user profile is displayed wherever the user's information appears to other users in AWS CodeStar.",
      successDescription: 'Success',
    })
    .input(CreateUserProfileRequestSchema)
    .output(CreateUserProfileResultSchema),
  postXAmzTargetCodeStar20170419DeleteProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.DeleteProject',
      description:
        'Deletes a project, including project resources. Does not delete users associated with the project, but does delete the IAM roles that allowed access to the project.',
      successDescription: 'Success',
    })
    .input(DeleteProjectRequestSchema)
    .output(DeleteProjectResultSchema),
  postXAmzTargetCodeStar20170419DeleteUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.DeleteUserProfile',
      description:
        'Deletes a user profile in AWS CodeStar, including all personal preference data associated with that profile, such as display name and email address. It does not delete the history of that user, for example the history of commits made by that user.',
      successDescription: 'Success',
    })
    .input(DeleteUserProfileRequestSchema)
    .output(DeleteUserProfileResultSchema),
  postXAmzTargetCodeStar20170419DescribeProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.DescribeProject',
      description: 'Describes a project and its resources.',
      successDescription: 'Success',
    })
    .input(DescribeProjectRequestSchema)
    .output(DescribeProjectResultSchema),
  postXAmzTargetCodeStar20170419DescribeUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.DescribeUserProfile',
      description: 'Describes a user in AWS CodeStar and the user attributes across all projects.',
      successDescription: 'Success',
    })
    .input(DescribeUserProfileRequestSchema)
    .output(DescribeUserProfileResultSchema),
  postXAmzTargetCodeStar20170419DisassociateTeamMember: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember',
      description:
        "Removes a user from a project. Removing a user from a project also removes the IAM policies from that user that allowed access to the project and its resources. Disassociating a team member does not remove that user's profile from AWS CodeStar. It does not remove the user from IAM.",
      successDescription: 'Success',
    })
    .input(DisassociateTeamMemberRequestSchema)
    .output(DisassociateTeamMemberResultSchema),
  postXAmzTargetCodeStar20170419ListProjects: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.ListProjects',
      description: 'Lists all projects in AWS CodeStar associated with your AWS account.',
      successDescription: 'Success',
    })
    .input(ListProjectsRequestSchema)
    .output(ListProjectsResultSchema),
  postXAmzTargetCodeStar20170419ListResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.ListResources',
      description: 'Lists resources associated with a project in AWS CodeStar.',
      successDescription: 'Success',
    })
    .input(ListResourcesRequestSchema)
    .output(ListResourcesResultSchema),
  postXAmzTargetCodeStar20170419ListTagsForProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.ListTagsForProject',
      description: 'Gets the tags for a project.',
      successDescription: 'Success',
    })
    .input(ListTagsForProjectRequestSchema)
    .output(ListTagsForProjectResultSchema),
  postXAmzTargetCodeStar20170419ListTeamMembers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.ListTeamMembers',
      description: 'Lists all team members associated with a project.',
      successDescription: 'Success',
    })
    .input(ListTeamMembersRequestSchema)
    .output(ListTeamMembersResultSchema),
  postXAmzTargetCodeStar20170419ListUserProfiles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.ListUserProfiles',
      description: 'Lists all the user profiles configured for your AWS account in AWS CodeStar.',
      successDescription: 'Success',
    })
    .input(ListUserProfilesRequestSchema)
    .output(ListUserProfilesResultSchema),
  postXAmzTargetCodeStar20170419TagProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.TagProject',
      description: 'Adds tags to a project.',
      successDescription: 'Success',
    })
    .input(TagProjectRequestSchema)
    .output(TagProjectResultSchema),
  postXAmzTargetCodeStar20170419UntagProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.UntagProject',
      description: 'Removes tags from a project.',
      successDescription: 'Success',
    })
    .input(UntagProjectRequestSchema)
    .output(UntagProjectResultSchema),
  postXAmzTargetCodeStar20170419UpdateProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.UpdateProject',
      description: 'Updates a project in AWS CodeStar.',
      successDescription: 'Success',
    })
    .input(UpdateProjectRequestSchema)
    .output(UpdateProjectResultSchema),
  postXAmzTargetCodeStar20170419UpdateTeamMember: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.UpdateTeamMember',
      description:
        "Updates a team member's attributes in an AWS CodeStar project. For example, you can change a team member's role in the project, or change whether they have remote access to project resources.",
      successDescription: 'Success',
    })
    .input(UpdateTeamMemberRequestSchema)
    .output(UpdateTeamMemberResultSchema),
  postXAmzTargetCodeStar20170419UpdateUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeStar_20170419.UpdateUserProfile',
      description:
        "Updates a user's profile in AWS CodeStar. The user profile is not project-specific. Information in the user profile is displayed wherever the user's information appears to other users in AWS CodeStar. ",
      successDescription: 'Success',
    })
    .input(UpdateUserProfileRequestSchema)
    .output(UpdateUserProfileResultSchema),
}
