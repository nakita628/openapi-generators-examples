import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountSchema,
  ApplicationPropertySchema,
  BranchSchema,
  BranchingModelSchema,
  BranchingModelSettingsSchema,
  BranchrestrictionSchema,
  CommitCommentSchema,
  CommitSchema,
  CommitstatusSchema,
  ComponentSchema,
  DeployKeySchema,
  DeploymentEnvironmentSchema,
  DeploymentSchema,
  DeploymentVariableSchema,
  EffectiveRepoBranchingModelSchema,
  ErrorSchema,
  IssueChangeSchema,
  IssueCommentSchema,
  IssueJobStatusSchema,
  IssueSchema,
  MilestoneSchema,
  PaginatedAccountsSchema,
  PaginatedAnnotationsSchema,
  PaginatedBranchesSchema,
  PaginatedBranchrestrictionsSchema,
  PaginatedChangesetSchema,
  PaginatedCommitCommentsSchema,
  PaginatedCommitstatusesSchema,
  PaginatedComponentsSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedDeployKeysSchema,
  PaginatedDeploymentVariableSchema,
  PaginatedDeploymentsSchema,
  PaginatedDiffstatsSchema,
  PaginatedEnvironmentsSchema,
  PaginatedFilesSchema,
  PaginatedIssueAttachmentsSchema,
  PaginatedIssueCommentsSchema,
  PaginatedIssuesSchema,
  PaginatedLogEntriesSchema,
  PaginatedMilestonesSchema,
  PaginatedPipelineCachesSchema,
  PaginatedPipelineKnownHostsSchema,
  PaginatedPipelineScheduleExecutionsSchema,
  PaginatedPipelineSchedulesSchema,
  PaginatedPipelineStepsSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedPipelinesSchema,
  PaginatedPullrequestCommentsSchema,
  PaginatedPullrequestsSchema,
  PaginatedRefsSchema,
  PaginatedReportsSchema,
  PaginatedRepositoriesSchema,
  PaginatedRepositoryGroupPermissionsSchema,
  PaginatedRepositoryUserPermissionsSchema,
  PaginatedTagsSchema,
  PaginatedTreeentriesSchema,
  PaginatedVersionsSchema,
  PaginatedWebhookSubscriptionsSchema,
  ParticipantSchema,
  PipelineBuildNumberSchema,
  PipelineCacheContentUriSchema,
  PipelineKnownHostSchema,
  PipelineScheduleSchema,
  PipelineSchema,
  PipelineSshKeyPairSchema,
  PipelineStepSchema,
  PipelineVariableSchema,
  PipelinesConfigSchema,
  PullrequestCommentSchema,
  PullrequestSchema,
  ReportAnnotationSchema,
  ReportSchema,
  RepositoryGroupPermissionSchema,
  RepositoryInheritanceStateSchema,
  RepositorySchema,
  RepositoryUserPermissionSchema,
  TagSchema,
  VersionSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  getRepositories: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        role: z.enum(['admin', 'contributor', 'member', 'owner']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRepositoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspace: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        role: z.enum(['admin', 'contributor', 'member', 'owner']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRepositoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlug: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlug: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string(), body: RepositorySchema }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlug: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string(), body: RepositorySchema }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlug: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        redirect_to: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchRestrictions: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        kind: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
      }),
    )
    .output(PaginatedBranchrestrictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugBranchRestrictions: t.procedure
    .input(
      z.object({ repo_slug: z.string(), workspace: z.string(), body: BranchrestrictionSchema }),
    )
    .output(BranchrestrictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(z.object({ id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(BranchrestrictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        body: BranchrestrictionSchema,
      }),
    )
    .output(BranchrestrictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(z.object({ id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchingModel: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(BranchingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchingModelSettings: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(BranchingModelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugBranchingModelSettings: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(BranchingModelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommit: t.procedure
    .input(z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitApprove: t.procedure
    .input(z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(ParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitApprove: t.procedure
    .input(z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitComments: t.procedure
    .input(
      z.object({
        commit: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedCommitCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitComments: t.procedure
    .input(
      z.object({
        commit: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        body: CommitCommentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.int(),
        commit: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    )
    .output(CommitCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.int(),
        commit: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        body: CommitCommentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.int(),
        commit: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    )
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        app_key: z.string(),
        property_name: z.string(),
        _attributes: z.array(z.enum(['public', 'read_only'])).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitPullrequests: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        page: z.int32().default(1).exactOptional(),
        pagelen: z.int32().default(30).exactOptional(),
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReports: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), commit: z.string() }))
    .output(PaginatedReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
        body: ReportSchema,
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotations: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
      }),
    )
    .output(PaginatedAnnotationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotations: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
        body: z.array(ReportAnnotationSchema).min(1).max(100),
      }),
    )
    .output(z.array(ReportAnnotationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
        annotationId: z.string(),
      }),
    )
    .output(ReportAnnotationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
        annotationId: z.string(),
        body: ReportAnnotationSchema,
      }),
    )
    .output(ReportAnnotationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        commit: z.string(),
        reportId: z.string(),
        annotationId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitStatuses: t.procedure
    .input(
      z.object({
        commit: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedCommitstatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuild: t.procedure
    .input(
      z.object({
        commit: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        body: CommitstatusSchema,
      }),
    )
    .output(CommitstatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKey: t.procedure
    .input(
      z.object({
        commit: z.string(),
        key: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    )
    .output(CommitstatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKey: t.procedure
    .input(
      z.object({
        commit: z.string(),
        key: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        body: CommitstatusSchema,
      }),
    )
    .output(CommitstatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommits: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedChangesetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommits: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedChangesetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitsRevision: t.procedure
    .input(z.object({ repo_slug: z.string(), revision: z.string(), workspace: z.string() }))
    .output(PaginatedChangesetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitsRevision: t.procedure
    .input(z.object({ repo_slug: z.string(), revision: z.string(), workspace: z.string() }))
    .output(PaginatedChangesetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugComponents: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedComponentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugComponentsComponentId: t.procedure
    .input(z.object({ component_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .output(ComponentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDefaultReviewers: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(z.object({ repo_slug: z.string(), target_username: z.string(), workspace: z.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(z.object({ repo_slug: z.string(), target_username: z.string(), workspace: z.string() }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(z.object({ repo_slug: z.string(), target_username: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployKeys: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedDeployKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDeployKeys: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(z.object({ key_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(DeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(z.object({ key_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(z.object({ key_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployments: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string() }))
    .output(PaginatedDeploymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), deployment_uuid: z.string() }))
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariables: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }))
    .output(PaginatedDeploymentVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariables:
    t.procedure
      .input(
        z.object({
          workspace: z.string(),
          repo_slug: z.string(),
          environment_uuid: z.string(),
          body: DeploymentVariableSchema,
        }),
      )
      .output(DeploymentVariableSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuid:
    t.procedure
      .input(
        z.object({
          workspace: z.string(),
          repo_slug: z.string(),
          environment_uuid: z.string(),
          variable_uuid: z.string(),
          body: DeploymentVariableSchema,
        }),
      )
      .output(DeploymentVariableSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuid:
    t.procedure
      .input(
        z.object({
          workspace: z.string(),
          repo_slug: z.string(),
          environment_uuid: z.string(),
          variable_uuid: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugDiffSpec: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        spec: z.string(),
        workspace: z.string(),
        context: z.int().exactOptional(),
        path: z.string().exactOptional(),
        ignore_whitespace: z.boolean().exactOptional(),
        binary: z.boolean().exactOptional(),
        renames: z.boolean().exactOptional(),
        merge: z.boolean().exactOptional(),
        topic: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDiffstatSpec: t.procedure
    .input(
      z.object({
        ignore_whitespace: z.boolean().exactOptional(),
        merge: z.boolean().exactOptional(),
        path: z.string().exactOptional(),
        renames: z.boolean().exactOptional(),
        repo_slug: z.string(),
        spec: z.string(),
        topic: z.boolean().exactOptional(),
        workspace: z.string(),
      }),
    )
    .output(PaginatedDiffstatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDownloads: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDownloads: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDownloadsFilename: t.procedure
    .input(z.object({ filename: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDownloadsFilename: t.procedure
    .input(z.object({ filename: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEffectiveBranchingModel: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(EffectiveRepoBranchingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewers: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedDefaultReviewerAndTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEnvironments: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string() }))
    .output(PaginatedEnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugEnvironments: t.procedure
    .input(
      z.object({ workspace: z.string(), repo_slug: z.string(), body: DeploymentEnvironmentSchema }),
    )
    .output(DeploymentEnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }))
    .output(DeploymentEnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChanges: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugFilehistoryCommitPath: t.procedure
    .input(
      z.object({
        commit: z.string(),
        path: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        renames: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedFilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugForks: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        role: z.enum(['admin', 'contributor', 'member', 'owner']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRepositoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugForks: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string(), body: RepositorySchema }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugHooks: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedWebhookSubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugHooks: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(z.object({ repo_slug: z.string(), uid: z.string(), workspace: z.string() }))
    .output(WebhookSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(z.object({ repo_slug: z.string(), uid: z.string(), workspace: z.string() }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(z.object({ repo_slug: z.string(), uid: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssues: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedIssuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssues: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string(), body: IssueSchema }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssuesExport: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        include_attachments: z.boolean().exactOptional(),
        project_key: z.string().exactOptional(),
        project_name: z.string().exactOptional(),
        send_email: z.boolean().exactOptional(),
        type: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesExportRepoNameIssuesTaskIdZip: t.procedure
    .input(
      z.object({
        repo_name: z.string(),
        repo_slug: z.string(),
        task_id: z.string(),
        workspace: z.string(),
      }),
    )
    .output(IssueJobStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesImport: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(IssueJobStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssuesImport: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(IssueJobStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueId: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(IssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugIssuesIssueId: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugIssuesIssueId: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachments: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedIssueAttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachments: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsPath: t.procedure
    .input(
      z.object({
        issue_id: z.string(),
        path: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsPath: t.procedure
    .input(
      z.object({
        issue_id: z.string(),
        path: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdChanges: t.procedure
    .input(
      z.object({
        issue_id: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedLogEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssuesIssueIdChanges: t.procedure
    .input(
      z.object({
        issue_id: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        changes: z
          .strictObject({
            assignee: z
              .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
              .exactOptional(),
            component: z
              .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
              .exactOptional(),
            content: z
              .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
              .exactOptional(),
            kind: z
              .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
              .exactOptional(),
            milestone: z
              .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
              .exactOptional(),
            priority: z
              .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
              .exactOptional(),
            state: z
              .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
              .exactOptional(),
            title: z
              .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
              .exactOptional(),
            version: z
              .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
        created_on: z.iso.datetime({ offset: true }).exactOptional(),
        issue: IssueSchema.exactOptional(),
        links: z
          .strictObject({
            issue: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
            self: z
              .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
              .meta({ description: 'A link to a resource related to this object.' })
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .strictObject({
            html: z
              .string()
              .meta({ description: "The user's content rendered as HTML." })
              .exactOptional(),
            markup: z
              .enum(['markdown', 'creole', 'plaintext'])
              .meta({
                description: 'The type of markup language the raw content is to be interpreted in.',
              })
              .exactOptional(),
            raw: z
              .string()
              .meta({ description: 'The text as it was typed by a user.' })
              .exactOptional(),
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        type: z.string(),
        user: AccountSchema.exactOptional(),
      }),
    )
    .output(IssueChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdChangesChangeId: t.procedure
    .input(
      z.object({
        change_id: z.string(),
        issue_id: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    )
    .output(IssueChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdComments: t.procedure
    .input(
      z.object({
        issue_id: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedIssueCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssuesIssueIdComments: t.procedure
    .input(
      z.object({
        issue_id: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        body: IssueCommentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.int(),
        issue_id: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    )
    .output(IssueCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.int(),
        issue_id: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        body: IssueCommentSchema,
      }),
    )
    .output(IssueCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.int(),
        issue_id: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdVote: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(ErrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugIssuesIssueIdVote: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(ErrorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdVote: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdWatch: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(ErrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugIssuesIssueIdWatch: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(ErrorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdWatch: t.procedure
    .input(z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(ErrorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeBaseRevspec: t.procedure
    .input(z.object({ repo_slug: z.string(), revspec: z.string(), workspace: z.string() }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMilestones: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedMilestonesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMilestonesMilestoneId: t.procedure
    .input(z.object({ milestone_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .output(MilestoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugOverrideSettings: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(RepositoryInheritanceStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugOverrideSettings: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPatchSpec: t.procedure
    .input(z.object({ repo_slug: z.string(), spec: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigGroups: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedRepositoryGroupPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(z.object({ group_slug: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(RepositoryGroupPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(z.object({ group_slug: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(RepositoryGroupPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(z.object({ group_slug: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigUsers: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedRepositoryUserPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(z.object({ repo_slug: z.string(), selected_user_id: z.string(), workspace: z.string() }))
    .output(RepositoryUserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(z.object({ repo_slug: z.string(), selected_user_id: z.string(), workspace: z.string() }))
    .output(RepositoryUserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(z.object({ repo_slug: z.string(), selected_user_id: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCaches: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigCaches: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string() }))
    .output(PaginatedPipelineCachesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), cache_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUri: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), cache_uuid: z.string() }))
    .output(PipelineCacheContentUriSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelines: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string() }))
    .output(PaginatedPipelinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelines: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), body: PipelineSchema }))
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), pipeline_uuid: z.string() }))
    .output(PipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidSteps: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), pipeline_uuid: z.string() }))
    .output(PaginatedPipelineStepsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuid: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pipeline_uuid: z.string(),
        step_uuid: z.string(),
      }),
    )
    .output(PipelineStepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLog: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pipeline_uuid: z.string(),
        step_uuid: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuid: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pipeline_uuid: z.string(),
        step_uuid: z.string(),
        log_uuid: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReports: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pipeline_uuid: z.string(),
        step_uuid: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCases:
    t.procedure
      .input(
        z.object({
          workspace: z.string(),
          repo_slug: z.string(),
          pipeline_uuid: z.string(),
          step_uuid: z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasons:
    t.procedure
      .input(
        z.object({
          workspace: z.string(),
          repo_slug: z.string(),
          pipeline_uuid: z.string(),
          step_uuid: z.string(),
          test_case_uuid: z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipeline: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), pipeline_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfig: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string() }))
    .output(PipelinesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfig: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), body: PipelinesConfigSchema }))
    .output(PipelinesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumber: t.procedure
    .input(
      z.object({ workspace: z.string(), repo_slug: z.string(), body: PipelineBuildNumberSchema }),
    )
    .output(PipelineBuildNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedules: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string() }))
    .output(PaginatedPipelineSchedulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigSchedules: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), body: PipelineScheduleSchema }))
    .output(PipelineScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }))
    .output(PipelineScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        schedule_uuid: z.string(),
        body: PipelineScheduleSchema,
      }),
    )
    .output(PipelineScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutions: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }))
    .output(PaginatedPipelineScheduleExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string() }))
    .output(PipelineSshKeyPairSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(
      z.object({ workspace: z.string(), repo_slug: z.string(), body: PipelineSshKeyPairSchema }),
    )
    .output(PipelineSshKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHosts: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string() }))
    .output(PaginatedPipelineKnownHostsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHosts: t.procedure
    .input(
      z.object({ workspace: z.string(), repo_slug: z.string(), body: PipelineKnownHostSchema }),
    )
    .output(PipelineKnownHostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), known_host_uuid: z.string() }))
    .output(PipelineKnownHostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        known_host_uuid: z.string(),
        body: PipelineKnownHostSchema,
      }),
    )
    .output(PipelineKnownHostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), known_host_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigVariables: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string() }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigVariables: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), variable_uuid: z.string() }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        variable_uuid: z.string(),
        body: PipelineVariableSchema,
      }),
    )
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(z.object({ workspace: z.string(), repo_slug: z.string(), variable_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    )
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        app_key: z.string(),
        property_name: z.string(),
        _attributes: z.array(z.enum(['public', 'read_only'])).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequests: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        state: z.enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).exactOptional(),
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequests: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string(), body: PullrequestSchema }))
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsActivity: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestId: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .output(PullrequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestId: t.procedure
    .input(
      z.object({
        pull_request_id: z.int(),
        repo_slug: z.string(),
        workspace: z.string(),
        body: PullrequestSchema,
      }),
    )
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivity: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApprove: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .output(ParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApprove: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdComments: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedPullrequestCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdComments: t.procedure
    .input(
      z.object({
        pull_request_id: z.int(),
        repo_slug: z.string(),
        workspace: z.string(),
        body: PullrequestCommentSchema,
      }),
    )
    .output(PullrequestCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.int(),
        pull_request_id: z.int(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    )
    .output(PullrequestCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.int(),
        pull_request_id: z.int(),
        repo_slug: z.string(),
        workspace: z.string(),
        body: PullrequestCommentSchema,
      }),
    )
    .output(PullrequestCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.int(),
        pull_request_id: z.int(),
        repo_slug: z.string(),
        workspace: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommits: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDecline: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiff: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstat: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMerge: t.procedure
    .input(
      z.object({
        pull_request_id: z.int(),
        repo_slug: z.string(),
        workspace: z.string(),
        async: z.boolean().exactOptional(),
        close_source_branch: z
          .boolean()
          .meta({
            description:
              'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
          })
          .exactOptional(),
        merge_strategy: z
          .enum(['merge_commit', 'squash', 'fast_forward'])
          .default('merge_commit')
          .meta({ description: 'The merge strategy that will be used to merge the pull request.' })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'The commit message that will be used on the resulting commit.' })
          .exactOptional(),
        type: z.string(),
      }),
    )
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskId: t.procedure
    .input(
      z.object({
        pull_request_id: z.int(),
        repo_slug: z.string(),
        task_id: z.string(),
        workspace: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatch: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChanges: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .output(ParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChanges: t.procedure
    .input(z.object({ pull_request_id: z.int(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatuses: t.procedure
    .input(
      z.object({
        pull_request_id: z.int(),
        repo_slug: z.string(),
        workspace: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedCommitstatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pullrequest_id: z.string(),
        app_key: z.string(),
        property_name: z.string(),
      }),
    )
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        repo_slug: z.string(),
        pullrequest_id: z.string(),
        app_key: z.string(),
        property_name: z.string(),
        _attributes: z.array(z.enum(['public', 'read_only'])).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName:
    t.procedure
      .input(
        z.object({
          workspace: z.string(),
          repo_slug: z.string(),
          pullrequest_id: z.string(),
          app_key: z.string(),
          property_name: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugRefs: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRefsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsBranches: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedBranchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugRefsBranches: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(BranchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsBranchesName: t.procedure
    .input(z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(BranchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugRefsBranchesName: t.procedure
    .input(z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsTags: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugRefsTags: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string(), body: TagSchema }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsTagsName: t.procedure
    .input(z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugRefsTagsName: t.procedure
    .input(z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugSrc: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        format: z.literal('meta').exactOptional(),
      }),
    )
    .output(PaginatedTreeentriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugSrc: t.procedure
    .input(
      z.object({
        repo_slug: z.string(),
        workspace: z.string(),
        message: z.string().exactOptional(),
        author: z.string().exactOptional(),
        parents: z.string().exactOptional(),
        files: z.string().exactOptional(),
        branch: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugSrcCommitPath: t.procedure
    .input(
      z.object({
        commit: z.string(),
        path: z.string(),
        repo_slug: z.string(),
        workspace: z.string(),
        format: z.enum(['meta', 'rendered']).exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        max_depth: z.int().exactOptional(),
      }),
    )
    .output(PaginatedTreeentriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugVersions: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedVersionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugVersionsVersionId: t.procedure
    .input(z.object({ repo_slug: z.string(), version_id: z.int(), workspace: z.string() }))
    .output(VersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugWatchers: t.procedure
    .input(z.object({ repo_slug: z.string(), workspace: z.string() }))
    .output(PaginatedAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
