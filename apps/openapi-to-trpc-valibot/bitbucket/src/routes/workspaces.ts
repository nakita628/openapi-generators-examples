import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BranchingModelSettingsSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedPipelineRunnersSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedProjectDeployKeysSchema,
  PaginatedProjectGroupPermissionsSchema,
  PaginatedProjectUserPermissionsSchema,
  PaginatedProjectsSchema,
  PaginatedPullrequestsSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWebhookSubscriptionsSchema,
  PaginatedWorkspaceMembershipsSchema,
  PipelineRunnerSchema,
  PipelineVariableSchema,
  ProjectBranchingModelSchema,
  ProjectDeployKeySchema,
  ProjectGroupPermissionSchema,
  ProjectSchema,
  ProjectUserPermissionSchema,
  UserSchema,
  WebhookSubscriptionSchema,
  WorkspaceMembershipSchema,
  WorkspaceSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesWorkspace: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(WorkspaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceCodesearch: t.procedure
    .input(v.object({ workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceHooks: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(PaginatedWebhookSubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceHooks: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceHooksUid: t.procedure
    .input(v.object({ workspace: v.string(), uid: v.string() }))
    .output(WebhookSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceHooksUid: t.procedure
    .input(v.object({ workspace: v.string(), uid: v.string() }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceHooksUid: t.procedure
    .input(v.object({ workspace: v.string(), uid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceMembers: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(PaginatedWorkspaceMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceMembersMember: t.procedure
    .input(v.object({ member: v.string(), workspace: v.string() }))
    .output(WorkspaceMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePermissions: t.procedure
    .input(v.object({ workspace: v.string(), q: v.optional(v.string()) }))
    .output(PaginatedWorkspaceMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePermissionsRepositories: t.procedure
    .input(
      v.object({ workspace: v.string(), q: v.optional(v.string()), sort: v.optional(v.string()) }),
    )
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePermissionsRepositoriesRepoSlug: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        workspace: v.string(),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfiguration: t.procedure
    .input(v.object({ workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJson: t.procedure
    .input(v.object({ workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigRunners: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(PaginatedPipelineRunnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspacePipelinesConfigRunners: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(PipelineRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid: t.procedure
    .input(v.object({ workspace: v.string(), runner_uuid: v.string() }))
    .output(PipelineRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid: t.procedure
    .input(v.object({ workspace: v.string(), runner_uuid: v.string() }))
    .output(PipelineRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid: t.procedure
    .input(v.object({ workspace: v.string(), runner_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigVariables: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspacePipelinesConfigVariables: t.procedure
    .input(v.object({ workspace: v.string(), body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigVariablesVariableUuid: t.procedure
    .input(v.object({ workspace: v.string(), variable_uuid: v.string() }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspacePipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      v.object({ workspace: v.string(), variable_uuid: v.string(), body: PipelineVariableSchema }),
    )
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuid: t.procedure
    .input(v.object({ workspace: v.string(), variable_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjects: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(PaginatedProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceProjects: t.procedure
    .input(v.object({ workspace: v.string(), body: ProjectSchema }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKey: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string() }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKey: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string(), body: ProjectSchema }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKey: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyBranchingModel: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string() }))
    .output(ProjectBranchingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettings: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string() }))
    .output(BranchingModelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettings: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string() }))
    .output(BranchingModelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewers: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string() }))
    .output(PaginatedDefaultReviewerAndTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser: t.procedure
    .input(v.object({ project_key: v.string(), selected_user: v.string(), workspace: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser: t.procedure
    .input(v.object({ project_key: v.string(), selected_user: v.string(), workspace: v.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser: t.procedure
    .input(v.object({ project_key: v.string(), selected_user: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDeployKeys: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string() }))
    .output(PaginatedProjectDeployKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceProjectsProjectKeyDeployKeys: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string() }))
    .output(ProjectDeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyId: t.procedure
    .input(v.object({ key_id: v.string(), project_key: v.string(), workspace: v.string() }))
    .output(ProjectDeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyId: t.procedure
    .input(v.object({ key_id: v.string(), project_key: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroups: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string() }))
    .output(PaginatedProjectGroupPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug: t.procedure
    .input(v.object({ group_slug: v.string(), project_key: v.string(), workspace: v.string() }))
    .output(ProjectGroupPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug: t.procedure
    .input(
      v.object({
        group_slug: v.string(),
        project_key: v.string(),
        workspace: v.string(),
        permission: v.picklist(['read', 'write', 'create-repo', 'admin']),
      }),
    )
    .output(ProjectGroupPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug: t.procedure
    .input(v.object({ group_slug: v.string(), project_key: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsers: t.procedure
    .input(v.object({ project_key: v.string(), workspace: v.string() }))
    .output(PaginatedProjectUserPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      v.object({ project_key: v.string(), selected_user_id: v.string(), workspace: v.string() }),
    )
    .output(ProjectUserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      v.object({
        project_key: v.string(),
        selected_user_id: v.string(),
        workspace: v.string(),
        permission: v.picklist(['read', 'write', 'create-repo', 'admin']),
      }),
    )
    .output(ProjectUserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      v.object({ project_key: v.string(), selected_user_id: v.string(), workspace: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePullrequestsSelectedUser: t.procedure
    .input(
      v.object({
        selected_user: v.string(),
        workspace: v.string(),
        state: v.optional(v.picklist(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])),
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceSettingsGpgPublicKey: t.procedure
    .input(v.object({ workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
