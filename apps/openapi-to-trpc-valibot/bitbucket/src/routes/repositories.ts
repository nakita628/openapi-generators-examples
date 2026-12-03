import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountSchema,
  ApplicationPropertySchema,
  BranchSchema,
  BranchingModelSchema,
  BranchingModelSettingsSchema,
  BranchrestrictionSchema,
  CommentResolutionSchema,
  CommentSchema,
  CommitCommentSchema,
  CommitSchema,
  CommitstatusSchema,
  DeployKeySchema,
  DeploymentEnvironmentSchema,
  DeploymentSchema,
  DeploymentVariableSchema,
  EffectiveRepoBranchingModelSchema,
  MergeQueuePullrequestSchema,
  MergeQueueSchema,
  PaginatedAccountsSchema,
  PaginatedAnnotationsSchema,
  PaginatedBranchesSchema,
  PaginatedBranchrestrictionsSchema,
  PaginatedChangesetSchema,
  PaginatedCommitCommentsSchema,
  PaginatedCommitstatusesSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedDeployKeysSchema,
  PaginatedDeploymentVariableSchema,
  PaginatedDeploymentsSchema,
  PaginatedDiffstatsSchema,
  PaginatedEnvironmentsSchema,
  PaginatedFileConflictsSchema,
  PaginatedFilesSchema,
  PaginatedMergeQueuePullrequestsSchema,
  PaginatedMergeQueuesSchema,
  PaginatedPipelineCachesSchema,
  PaginatedPipelineKnownHostsSchema,
  PaginatedPipelineRunnersSchema,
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
  PaginatedTasksSchema,
  PaginatedTreeentriesSchema,
  PaginatedWebhookSubscriptionsSchema,
  ParticipantSchema,
  PipelineBuildNumberSchema,
  PipelineCacheContentUriSchema,
  PipelineKnownHostSchema,
  PipelineRunnerSchema,
  PipelineSchedulePostRequestBodySchema,
  PipelineSchedulePutRequestBodySchema,
  PipelineScheduleSchema,
  PipelineSchema,
  PipelineSshKeyPairSchema,
  PipelineStepSchema,
  PipelineVariableSchema,
  PipelinesConfigSchema,
  PullrequestCommentSchema,
  PullrequestCommentTaskSchema,
  PullrequestMergeabilityChecksSchema,
  PullrequestSchema,
  ReportAnnotationSchema,
  ReportSchema,
  RepositoryGroupPermissionSchema,
  RepositoryInheritanceStateSchema,
  RepositorySchema,
  RepositoryUserPermissionSchema,
  TagSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  getRepositoriesWorkspace: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        role: v.optional(v.picklist(['admin', 'contributor', 'member', 'owner'])),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PaginatedRepositoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlug: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlug: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string(), body: RepositorySchema }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlug: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string(), body: RepositorySchema }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlug: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        workspace: v.string(),
        redirect_to: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchRestrictions: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        workspace: v.string(),
        kind: v.optional(v.string()),
        pattern: v.optional(v.string()),
      }),
    )
    .output(PaginatedBranchrestrictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugBranchRestrictions: t.procedure
    .input(
      v.object({ repo_slug: v.string(), workspace: v.string(), body: BranchrestrictionSchema }),
    )
    .output(BranchrestrictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(v.object({ id: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .output(BranchrestrictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
        body: BranchrestrictionSchema,
      }),
    )
    .output(BranchrestrictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(v.object({ id: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchingModel: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(BranchingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchingModelSettings: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(BranchingModelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugBranchingModelSettings: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(BranchingModelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommit: t.procedure
    .input(v.object({ commit: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitApprove: t.procedure
    .input(v.object({ commit: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .output(ParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitApprove: t.procedure
    .input(v.object({ commit: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitComments: t.procedure
    .input(
      v.object({
        commit: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PaginatedCommitCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitComments: t.procedure
    .input(
      v.object({
        commit: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
        body: CommitCommentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        commit: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .output(CommitCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        commit: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
        body: CommitCommentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        commit: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    )
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        app_key: v.string(),
        property_name: v.string(),
        _attributes: v.optional(v.array(v.picklist(['public', 'read_only']))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitPullrequests: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        pagelen: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          30,
        ),
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReports: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), commit: v.string() }))
    .output(PaginatedReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
        body: ReportSchema,
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotations: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
      }),
    )
    .output(PaginatedAnnotationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotations: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
        body: v.pipe(v.array(ReportAnnotationSchema), v.minLength(1), v.maxLength(100)),
      }),
    )
    .output(v.array(ReportAnnotationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
        annotationId: v.string(),
      }),
    )
    .output(ReportAnnotationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
        annotationId: v.string(),
        body: ReportAnnotationSchema,
      }),
    )
    .output(ReportAnnotationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        commit: v.string(),
        reportId: v.string(),
        annotationId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitStatuses: t.procedure
    .input(
      v.object({
        commit: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
        refname: v.optional(v.string()),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PaginatedCommitstatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuild: t.procedure
    .input(
      v.object({
        commit: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
        body: CommitstatusSchema,
      }),
    )
    .output(CommitstatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKey: t.procedure
    .input(
      v.object({
        commit: v.string(),
        key: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .output(CommitstatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKey: t.procedure
    .input(
      v.object({
        commit: v.string(),
        key: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
        body: CommitstatusSchema,
      }),
    )
    .output(CommitstatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommits: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(PaginatedChangesetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommits: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(PaginatedChangesetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitsRevision: t.procedure
    .input(v.object({ repo_slug: v.string(), revision: v.string(), workspace: v.string() }))
    .output(PaginatedChangesetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitsRevision: t.procedure
    .input(v.object({ repo_slug: v.string(), revision: v.string(), workspace: v.string() }))
    .output(PaginatedChangesetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDefaultReviewers: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(PaginatedAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(v.object({ repo_slug: v.string(), target_username: v.string(), workspace: v.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(v.object({ repo_slug: v.string(), target_username: v.string(), workspace: v.string() }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(v.object({ repo_slug: v.string(), target_username: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployKeys: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(PaginatedDeployKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDeployKeys: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(v.object({ key_id: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .output(DeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(v.object({ key_id: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(v.object({ key_id: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployments: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PaginatedDeploymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), deployment_uuid: v.string() }))
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariables: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), environment_uuid: v.string() }))
    .output(PaginatedDeploymentVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariables:
    t.procedure
      .input(
        v.object({
          workspace: v.string(),
          repo_slug: v.string(),
          environment_uuid: v.string(),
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
        v.object({
          workspace: v.string(),
          repo_slug: v.string(),
          environment_uuid: v.string(),
          variable_uuid: v.string(),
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
        v.object({
          workspace: v.string(),
          repo_slug: v.string(),
          environment_uuid: v.string(),
          variable_uuid: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugDiffSpec: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        spec: v.string(),
        workspace: v.string(),
        context: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        ignore_whitespace: v.optional(v.boolean()),
        binary: v.optional(v.boolean()),
        renames: v.optional(v.boolean()),
        merge: v.optional(v.boolean()),
        topic: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDiffstatSpec: t.procedure
    .input(
      v.object({
        ignore_whitespace: v.optional(v.boolean()),
        merge: v.optional(v.boolean()),
        path: v.optional(v.string()),
        renames: v.optional(v.boolean()),
        repo_slug: v.string(),
        spec: v.string(),
        topic: v.optional(v.boolean()),
        workspace: v.string(),
      }),
    )
    .output(PaginatedDiffstatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDownloads: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDownloads: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDownloadsFilename: t.procedure
    .input(v.object({ filename: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDownloadsFilename: t.procedure
    .input(v.object({ filename: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEffectiveBranchingModel: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(EffectiveRepoBranchingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewers: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(PaginatedDefaultReviewerAndTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEnvironments: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PaginatedEnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugEnvironments: t.procedure
    .input(
      v.object({ workspace: v.string(), repo_slug: v.string(), body: DeploymentEnvironmentSchema }),
    )
    .output(DeploymentEnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), environment_uuid: v.string() }))
    .output(DeploymentEnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), environment_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChanges: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), environment_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugFileConflictsSpec: t.procedure
    .input(v.object({ repo_slug: v.string(), spec: v.string(), workspace: v.string() }))
    .output(PaginatedFileConflictsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugFilehistoryCommitPath: t.procedure
    .input(
      v.object({
        commit: v.string(),
        path: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
        renames: v.optional(v.string()),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PaginatedFilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugForks: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        workspace: v.string(),
        role: v.optional(v.picklist(['admin', 'contributor', 'member', 'owner'])),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PaginatedRepositoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugForks: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string(), body: RepositorySchema }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugHooks: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PaginatedWebhookSubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugHooks: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), uid: v.string() }))
    .output(WebhookSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), uid: v.string() }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), uid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeBaseRevspec: t.procedure
    .input(v.object({ repo_slug: v.string(), revspec: v.string(), workspace: v.string() }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeQueues: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        target_branch: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        pagelen: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          10,
        ),
      }),
    )
    .output(PaginatedMergeQueuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuid: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        merge_queue_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MergeQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueue: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        merge_queue_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        pagelen: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          10,
        ),
      }),
    )
    .output(PaginatedMergeQueuePullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        merge_queue_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pullrequest_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(MergeQueuePullrequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        merge_queue_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pullrequest_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugOverrideSettings: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(RepositoryInheritanceStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugOverrideSettings: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPatchSpec: t.procedure
    .input(v.object({ repo_slug: v.string(), spec: v.string(), workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigGroups: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(PaginatedRepositoryGroupPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(v.object({ group_slug: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .output(RepositoryGroupPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(
      v.object({
        group_slug: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
        permission: v.picklist(['read', 'write', 'admin']),
      }),
    )
    .output(RepositoryGroupPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(v.object({ group_slug: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigUsers: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(PaginatedRepositoryUserPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(v.object({ repo_slug: v.string(), selected_user_id: v.string(), workspace: v.string() }))
    .output(RepositoryUserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        selected_user_id: v.string(),
        workspace: v.string(),
        permission: v.picklist(['read', 'write', 'admin']),
      }),
    )
    .output(RepositoryUserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(v.object({ repo_slug: v.string(), selected_user_id: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelines: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        'creator.uuid': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'target.ref_type': v.optional(v.picklist(['BRANCH', 'TAG', 'ANNOTATED_TAG'])),
        'target.ref_name': v.optional(v.string()),
        'target.branch': v.optional(v.string()),
        'target.commit.hash': v.optional(v.string()),
        'target.selector.pattern': v.optional(v.string()),
        'target.selector.type': v.optional(
          v.picklist(['BRANCH', 'TAG', 'CUSTOM', 'PULLREQUESTS', 'DEFAULT']),
        ),
        created_on: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        trigger_type: v.optional(v.picklist(['PUSH', 'MANUAL', 'SCHEDULED', 'PARENT_STEP'])),
        status: v.optional(
          v.picklist([
            'PARSING',
            'PENDING',
            'PAUSED',
            'HALTED',
            'BUILDING',
            'ERROR',
            'PASSED',
            'FAILED',
            'STOPPED',
            'UNKNOWN',
          ]),
        ),
        sort: v.optional(v.picklist(['creator.uuid', 'created_on', 'run_creation_date'])),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        pagelen: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          10,
        ),
      }),
    )
    .output(PaginatedPipelinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelines: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        merge_defaults: v.optional(v.boolean(), false),
        target_branch_to_create: v.optional(v.string()),
        body: PipelineSchema,
      }),
    )
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigCaches: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PaginatedPipelineCachesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCaches: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), cache_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUri: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), cache_uuid: v.string() }))
    .output(PipelineCacheContentUriSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigRunners: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PaginatedPipelineRunnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigRunners: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PipelineRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), runner_uuid: v.string() }))
    .output(PipelineRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), runner_uuid: v.string() }))
    .output(PipelineRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), runner_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), pipeline_uuid: v.string() }))
    .output(PipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidSteps: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), pipeline_uuid: v.string() }))
    .output(PaginatedPipelineStepsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuid: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pipeline_uuid: v.string(),
        step_uuid: v.string(),
      }),
    )
    .output(PipelineStepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLog: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pipeline_uuid: v.string(),
        step_uuid: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuid: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pipeline_uuid: v.string(),
        step_uuid: v.string(),
        log_uuid: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReports: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pipeline_uuid: v.string(),
        step_uuid: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCases:
    t.procedure
      .input(
        v.object({
          workspace: v.string(),
          repo_slug: v.string(),
          pipeline_uuid: v.string(),
          step_uuid: v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasons:
    t.procedure
      .input(
        v.object({
          workspace: v.string(),
          repo_slug: v.string(),
          pipeline_uuid: v.string(),
          step_uuid: v.string(),
          test_case_uuid: v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipeline: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), pipeline_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfig: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PipelinesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfig: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), body: PipelinesConfigSchema }))
    .output(PipelinesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumber: t.procedure
    .input(
      v.object({ workspace: v.string(), repo_slug: v.string(), body: PipelineBuildNumberSchema }),
    )
    .output(PipelineBuildNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedules: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PaginatedPipelineSchedulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigSchedules: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        body: PipelineSchedulePostRequestBodySchema,
      }),
    )
    .output(PipelineScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), schedule_uuid: v.string() }))
    .output(PipelineScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        schedule_uuid: v.string(),
        body: PipelineSchedulePutRequestBodySchema,
      }),
    )
    .output(PipelineScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), schedule_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutions: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), schedule_uuid: v.string() }))
    .output(PaginatedPipelineScheduleExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PipelineSshKeyPairSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(
      v.object({ workspace: v.string(), repo_slug: v.string(), body: PipelineSshKeyPairSchema }),
    )
    .output(PipelineSshKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHosts: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PaginatedPipelineKnownHostsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHosts: t.procedure
    .input(
      v.object({ workspace: v.string(), repo_slug: v.string(), body: PipelineKnownHostSchema }),
    )
    .output(PipelineKnownHostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), known_host_uuid: v.string() }))
    .output(PipelineKnownHostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        known_host_uuid: v.string(),
        body: PipelineKnownHostSchema,
      }),
    )
    .output(PipelineKnownHostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), known_host_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigVariables: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string() }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigVariables: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), variable_uuid: v.string() }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        variable_uuid: v.string(),
        body: PipelineVariableSchema,
      }),
    )
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(v.object({ workspace: v.string(), repo_slug: v.string(), variable_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    )
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        app_key: v.string(),
        property_name: v.string(),
        _attributes: v.optional(v.array(v.picklist(['public', 'read_only']))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequests: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        workspace: v.string(),
        state: v.optional(v.picklist(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])),
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequests: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string(), body: PullrequestSchema }))
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsActivity: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestId: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .output(PullrequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestId: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
        body: PullrequestSchema,
      }),
    )
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivity: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApprove: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .output(ParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApprove: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdComments: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .output(PaginatedPullrequestCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdComments: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
        body: PullrequestCommentSchema,
      }),
    )
    .output(PullrequestCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .output(PullrequestCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
        body: PullrequestCommentSchema,
      }),
    )
    .output(PullrequestCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolve: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .output(CommentResolutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolve: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommits: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflicts: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDecline: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiff: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstat: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMerge: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
        async: v.optional(v.boolean()),
        type: v.string(),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The commit message that will be used on the resulting commit. Note that the size of the message is limited to 128 KiB.',
            ),
          ),
        ),
        close_source_branch: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
            ),
          ),
        ),
        merge_strategy: v.pipe(
          v.optional(
            v.picklist([
              'merge_commit',
              'squash',
              'fast_forward',
              'squash_fast_forward',
              'rebase_fast_forward',
              'rebase_merge',
            ]),
            'merge_commit',
          ),
          v.description('The merge strategy that will be used to merge the pull request.'),
        ),
      }),
    )
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskId: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        task_id: v.string(),
        workspace: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecks: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
        q: v.optional(v.string()),
      }),
    )
    .output(PullrequestMergeabilityChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatch: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChanges: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .output(ParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChanges: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatuses: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PaginatedCommitstatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasks: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
        pagelen: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PaginatedTasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasks: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        workspace: v.string(),
        content: v.pipe(
          v.strictObject({ raw: v.pipe(v.string(), v.description('The task contents')) }),
          v.description('task raw content'),
        ),
        comment: v.optional(CommentSchema),
        pending: v.optional(v.boolean()),
      }),
    )
    .output(PullrequestCommentTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskId: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        task_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workspace: v.string(),
      }),
    )
    .output(PullrequestCommentTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskId: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        task_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workspace: v.string(),
        content: v.optional(
          v.pipe(
            v.strictObject({ raw: v.pipe(v.string(), v.description('The task contents')) }),
            v.description('task raw content'),
          ),
        ),
        state: v.optional(v.picklist(['RESOLVED', 'UNRESOLVED'])),
      }),
    )
    .output(PullrequestCommentTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskId: t.procedure
    .input(
      v.object({
        pull_request_id: v.pipe(v.number(), v.integer()),
        repo_slug: v.string(),
        task_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workspace: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pullrequest_id: v.string(),
        app_key: v.string(),
        property_name: v.string(),
      }),
    )
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        repo_slug: v.string(),
        pullrequest_id: v.string(),
        app_key: v.string(),
        property_name: v.string(),
        _attributes: v.optional(v.array(v.picklist(['public', 'read_only']))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName:
    t.procedure
      .input(
        v.object({
          workspace: v.string(),
          repo_slug: v.string(),
          pullrequest_id: v.string(),
          app_key: v.string(),
          property_name: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugRefs: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        workspace: v.string(),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PaginatedRefsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsBranches: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        workspace: v.string(),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PaginatedBranchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugRefsBranches: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(BranchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsBranchesName: t.procedure
    .input(v.object({ name: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .output(BranchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugRefsBranchesName: t.procedure
    .input(v.object({ name: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsTags: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        workspace: v.string(),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PaginatedTagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugRefsTags: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string(), body: TagSchema }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsTagsName: t.procedure
    .input(v.object({ name: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugRefsTagsName: t.procedure
    .input(v.object({ name: v.string(), repo_slug: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugSrc: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        workspace: v.string(),
        format: v.optional(v.literal('meta')),
      }),
    )
    .output(PaginatedTreeentriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugSrc: t.procedure
    .input(
      v.object({
        repo_slug: v.string(),
        workspace: v.string(),
        message: v.optional(v.string()),
        author: v.optional(v.string()),
        parents: v.optional(v.string()),
        files: v.optional(v.string()),
        branch: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugSrcCommitPath: t.procedure
    .input(
      v.object({
        commit: v.string(),
        path: v.string(),
        repo_slug: v.string(),
        workspace: v.string(),
        format: v.optional(v.picklist(['meta', 'rendered'])),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
        max_depth: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PaginatedTreeentriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugWatchers: t.procedure
    .input(v.object({ repo_slug: v.string(), workspace: v.string() }))
    .output(PaginatedAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
