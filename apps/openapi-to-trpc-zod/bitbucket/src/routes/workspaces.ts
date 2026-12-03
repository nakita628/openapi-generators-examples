import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ workspace: z.string() }))
    .output(WorkspaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceCodesearch: t.procedure
    .input(z.object({ workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceHooks: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(PaginatedWebhookSubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceHooks: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceHooksUid: t.procedure
    .input(z.object({ workspace: z.string(), uid: z.string() }))
    .output(WebhookSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceHooksUid: t.procedure
    .input(z.object({ workspace: z.string(), uid: z.string() }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceHooksUid: t.procedure
    .input(z.object({ workspace: z.string(), uid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceMembers: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(PaginatedWorkspaceMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceMembersMember: t.procedure
    .input(z.object({ member: z.string(), workspace: z.string() }))
    .output(WorkspaceMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePermissions: t.procedure
    .input(z.object({ workspace: z.string(), q: z.string().exactOptional() }))
    .output(PaginatedWorkspaceMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePermissionsRepositories: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePermissionsRepositoriesRepoSlug: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfiguration: t.procedure
    .input(z.object({ workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJson: t.procedure
    .input(z.object({ workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigRunners: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(PaginatedPipelineRunnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspacePipelinesConfigRunners: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(PipelineRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid: t.procedure
    .input(z.object({ workspace: z.string(), runner_uuid: z.string() }))
    .output(PipelineRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid: t.procedure
    .input(z.object({ workspace: z.string(), runner_uuid: z.string() }))
    .output(PipelineRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid: t.procedure
    .input(z.object({ workspace: z.string(), runner_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigVariables: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspacePipelinesConfigVariables: t.procedure
    .input(z.object({ workspace: z.string(), body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigVariablesVariableUuid: t.procedure
    .input(z.object({ workspace: z.string(), variable_uuid: z.string() }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspacePipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      z.object({ workspace: z.string(), variable_uuid: z.string(), body: PipelineVariableSchema }),
    )
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuid: t.procedure
    .input(z.object({ workspace: z.string(), variable_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjects: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(PaginatedProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceProjects: t.procedure
    .input(z.object({ workspace: z.string(), body: ProjectSchema }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKey: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string() }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKey: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string(), body: ProjectSchema }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKey: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyBranchingModel: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string() }))
    .output(ProjectBranchingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettings: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string() }))
    .output(BranchingModelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettings: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string() }))
    .output(BranchingModelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewers: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string() }))
    .output(PaginatedDefaultReviewerAndTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser: t.procedure
    .input(z.object({ project_key: z.string(), selected_user: z.string(), workspace: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser: t.procedure
    .input(z.object({ project_key: z.string(), selected_user: z.string(), workspace: z.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser: t.procedure
    .input(z.object({ project_key: z.string(), selected_user: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDeployKeys: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string() }))
    .output(PaginatedProjectDeployKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceProjectsProjectKeyDeployKeys: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string() }))
    .output(ProjectDeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyId: t.procedure
    .input(z.object({ key_id: z.string(), project_key: z.string(), workspace: z.string() }))
    .output(ProjectDeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyId: t.procedure
    .input(z.object({ key_id: z.string(), project_key: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroups: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string() }))
    .output(PaginatedProjectGroupPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug: t.procedure
    .input(z.object({ group_slug: z.string(), project_key: z.string(), workspace: z.string() }))
    .output(ProjectGroupPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug: t.procedure
    .input(
      z.object({
        group_slug: z.string(),
        project_key: z.string(),
        workspace: z.string(),
        permission: z.enum(['read', 'write', 'create-repo', 'admin']),
      }),
    )
    .output(ProjectGroupPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug: t.procedure
    .input(z.object({ group_slug: z.string(), project_key: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsers: t.procedure
    .input(z.object({ project_key: z.string(), workspace: z.string() }))
    .output(PaginatedProjectUserPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      z.object({ project_key: z.string(), selected_user_id: z.string(), workspace: z.string() }),
    )
    .output(ProjectUserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      z.object({
        project_key: z.string(),
        selected_user_id: z.string(),
        workspace: z.string(),
        permission: z.enum(['read', 'write', 'create-repo', 'admin']),
      }),
    )
    .output(ProjectUserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      z.object({ project_key: z.string(), selected_user_id: z.string(), workspace: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePullrequestsSelectedUser: t.procedure
    .input(
      z.object({
        selected_user: z.string(),
        workspace: z.string(),
        state: z.enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).exactOptional(),
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceSettingsGpgPublicKey: t.procedure
    .input(z.object({ workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
