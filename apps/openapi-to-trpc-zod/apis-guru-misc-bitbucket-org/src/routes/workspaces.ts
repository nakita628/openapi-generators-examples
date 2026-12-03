import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BranchingModelSettingsSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedProjectDeployKeysSchema,
  PaginatedProjectsSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWebhookSubscriptionsSchema,
  PaginatedWorkspaceMembershipsSchema,
  PaginatedWorkspacesSchema,
  PipelineVariableSchema,
  ProjectBranchingModelSchema,
  ProjectDeployKeySchema,
  ProjectSchema,
  SearchResultPageSchema,
  UserSchema,
  WebhookSubscriptionSchema,
  WorkspaceMembershipSchema,
  WorkspaceSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure
    .input(
      z.object({
        role: z.enum(['owner', 'collaborator', 'member']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedWorkspacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspace: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(WorkspaceSchema)
    .query(() => {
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
    .input(z.object({ uid: z.string(), workspace: z.string() }))
    .output(WebhookSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceHooksUid: t.procedure
    .input(z.object({ uid: z.string(), workspace: z.string() }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceHooksUid: t.procedure
    .input(z.object({ uid: z.string(), workspace: z.string() }))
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
  getWorkspacesWorkspaceSearchCode: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        search_query: z.string(),
        page: z.int32().default(1).exactOptional(),
        pagelen: z.int32().default(10).exactOptional(),
      }),
    )
    .output(SearchResultPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
