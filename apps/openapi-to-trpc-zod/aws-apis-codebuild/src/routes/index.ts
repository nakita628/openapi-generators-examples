import { initTRPC } from '@trpc/server'
import { XAmzTargetCodeBuild20161006BatchDeleteBuildsRouter } from './x-amz-target-code-build20161006-batch-delete-builds'
import { XAmzTargetCodeBuild20161006BatchGetBuildBatchesRouter } from './x-amz-target-code-build20161006-batch-get-build-batches'
import { XAmzTargetCodeBuild20161006BatchGetBuildsRouter } from './x-amz-target-code-build20161006-batch-get-builds'
import { XAmzTargetCodeBuild20161006BatchGetProjectsRouter } from './x-amz-target-code-build20161006-batch-get-projects'
import { XAmzTargetCodeBuild20161006BatchGetReportGroupsRouter } from './x-amz-target-code-build20161006-batch-get-report-groups'
import { XAmzTargetCodeBuild20161006BatchGetReportsRouter } from './x-amz-target-code-build20161006-batch-get-reports'
import { XAmzTargetCodeBuild20161006CreateProjectRouter } from './x-amz-target-code-build20161006-create-project'
import { XAmzTargetCodeBuild20161006CreateReportGroupRouter } from './x-amz-target-code-build20161006-create-report-group'
import { XAmzTargetCodeBuild20161006CreateWebhookRouter } from './x-amz-target-code-build20161006-create-webhook'
import { XAmzTargetCodeBuild20161006DeleteBuildBatchRouter } from './x-amz-target-code-build20161006-delete-build-batch'
import { XAmzTargetCodeBuild20161006DeleteProjectRouter } from './x-amz-target-code-build20161006-delete-project'
import { XAmzTargetCodeBuild20161006DeleteReportRouter } from './x-amz-target-code-build20161006-delete-report'
import { XAmzTargetCodeBuild20161006DeleteReportGroupRouter } from './x-amz-target-code-build20161006-delete-report-group'
import { XAmzTargetCodeBuild20161006DeleteResourcePolicyRouter } from './x-amz-target-code-build20161006-delete-resource-policy'
import { XAmzTargetCodeBuild20161006DeleteSourceCredentialsRouter } from './x-amz-target-code-build20161006-delete-source-credentials'
import { XAmzTargetCodeBuild20161006DeleteWebhookRouter } from './x-amz-target-code-build20161006-delete-webhook'
import { XAmzTargetCodeBuild20161006DescribeCodeCoveragesRouter } from './x-amz-target-code-build20161006-describe-code-coverages'
import { XAmzTargetCodeBuild20161006DescribeTestCasesRouter } from './x-amz-target-code-build20161006-describe-test-cases'
import { XAmzTargetCodeBuild20161006GetReportGroupTrendRouter } from './x-amz-target-code-build20161006-get-report-group-trend'
import { XAmzTargetCodeBuild20161006GetResourcePolicyRouter } from './x-amz-target-code-build20161006-get-resource-policy'
import { XAmzTargetCodeBuild20161006ImportSourceCredentialsRouter } from './x-amz-target-code-build20161006-import-source-credentials'
import { XAmzTargetCodeBuild20161006InvalidateProjectCacheRouter } from './x-amz-target-code-build20161006-invalidate-project-cache'
import { XAmzTargetCodeBuild20161006ListBuildBatchesRouter } from './x-amz-target-code-build20161006-list-build-batches'
import { XAmzTargetCodeBuild20161006ListBuildBatchesForProjectRouter } from './x-amz-target-code-build20161006-list-build-batches-for-project'
import { XAmzTargetCodeBuild20161006ListBuildsRouter } from './x-amz-target-code-build20161006-list-builds'
import { XAmzTargetCodeBuild20161006ListBuildsForProjectRouter } from './x-amz-target-code-build20161006-list-builds-for-project'
import { XAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesRouter } from './x-amz-target-code-build20161006-list-curated-environment-images'
import { XAmzTargetCodeBuild20161006ListProjectsRouter } from './x-amz-target-code-build20161006-list-projects'
import { XAmzTargetCodeBuild20161006ListReportGroupsRouter } from './x-amz-target-code-build20161006-list-report-groups'
import { XAmzTargetCodeBuild20161006ListReportsRouter } from './x-amz-target-code-build20161006-list-reports'
import { XAmzTargetCodeBuild20161006ListReportsForReportGroupRouter } from './x-amz-target-code-build20161006-list-reports-for-report-group'
import { XAmzTargetCodeBuild20161006ListSharedProjectsRouter } from './x-amz-target-code-build20161006-list-shared-projects'
import { XAmzTargetCodeBuild20161006ListSharedReportGroupsRouter } from './x-amz-target-code-build20161006-list-shared-report-groups'
import { XAmzTargetCodeBuild20161006ListSourceCredentialsRouter } from './x-amz-target-code-build20161006-list-source-credentials'
import { XAmzTargetCodeBuild20161006PutResourcePolicyRouter } from './x-amz-target-code-build20161006-put-resource-policy'
import { XAmzTargetCodeBuild20161006RetryBuildRouter } from './x-amz-target-code-build20161006-retry-build'
import { XAmzTargetCodeBuild20161006RetryBuildBatchRouter } from './x-amz-target-code-build20161006-retry-build-batch'
import { XAmzTargetCodeBuild20161006StartBuildRouter } from './x-amz-target-code-build20161006-start-build'
import { XAmzTargetCodeBuild20161006StartBuildBatchRouter } from './x-amz-target-code-build20161006-start-build-batch'
import { XAmzTargetCodeBuild20161006StopBuildRouter } from './x-amz-target-code-build20161006-stop-build'
import { XAmzTargetCodeBuild20161006StopBuildBatchRouter } from './x-amz-target-code-build20161006-stop-build-batch'
import { XAmzTargetCodeBuild20161006UpdateProjectRouter } from './x-amz-target-code-build20161006-update-project'
import { XAmzTargetCodeBuild20161006UpdateProjectVisibilityRouter } from './x-amz-target-code-build20161006-update-project-visibility'
import { XAmzTargetCodeBuild20161006UpdateReportGroupRouter } from './x-amz-target-code-build20161006-update-report-group'
import { XAmzTargetCodeBuild20161006UpdateWebhookRouter } from './x-amz-target-code-build20161006-update-webhook'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetCodeBuild20161006BatchDeleteBuilds: XAmzTargetCodeBuild20161006BatchDeleteBuildsRouter,
  XAmzTargetCodeBuild20161006BatchGetBuildBatches:
    XAmzTargetCodeBuild20161006BatchGetBuildBatchesRouter,
  XAmzTargetCodeBuild20161006BatchGetBuilds: XAmzTargetCodeBuild20161006BatchGetBuildsRouter,
  XAmzTargetCodeBuild20161006BatchGetProjects: XAmzTargetCodeBuild20161006BatchGetProjectsRouter,
  XAmzTargetCodeBuild20161006BatchGetReportGroups:
    XAmzTargetCodeBuild20161006BatchGetReportGroupsRouter,
  XAmzTargetCodeBuild20161006BatchGetReports: XAmzTargetCodeBuild20161006BatchGetReportsRouter,
  XAmzTargetCodeBuild20161006CreateProject: XAmzTargetCodeBuild20161006CreateProjectRouter,
  XAmzTargetCodeBuild20161006CreateReportGroup: XAmzTargetCodeBuild20161006CreateReportGroupRouter,
  XAmzTargetCodeBuild20161006CreateWebhook: XAmzTargetCodeBuild20161006CreateWebhookRouter,
  XAmzTargetCodeBuild20161006DeleteBuildBatch: XAmzTargetCodeBuild20161006DeleteBuildBatchRouter,
  XAmzTargetCodeBuild20161006DeleteProject: XAmzTargetCodeBuild20161006DeleteProjectRouter,
  XAmzTargetCodeBuild20161006DeleteReport: XAmzTargetCodeBuild20161006DeleteReportRouter,
  XAmzTargetCodeBuild20161006DeleteReportGroup: XAmzTargetCodeBuild20161006DeleteReportGroupRouter,
  XAmzTargetCodeBuild20161006DeleteResourcePolicy:
    XAmzTargetCodeBuild20161006DeleteResourcePolicyRouter,
  XAmzTargetCodeBuild20161006DeleteSourceCredentials:
    XAmzTargetCodeBuild20161006DeleteSourceCredentialsRouter,
  XAmzTargetCodeBuild20161006DeleteWebhook: XAmzTargetCodeBuild20161006DeleteWebhookRouter,
  XAmzTargetCodeBuild20161006DescribeCodeCoverages:
    XAmzTargetCodeBuild20161006DescribeCodeCoveragesRouter,
  XAmzTargetCodeBuild20161006DescribeTestCases: XAmzTargetCodeBuild20161006DescribeTestCasesRouter,
  XAmzTargetCodeBuild20161006GetReportGroupTrend:
    XAmzTargetCodeBuild20161006GetReportGroupTrendRouter,
  XAmzTargetCodeBuild20161006GetResourcePolicy: XAmzTargetCodeBuild20161006GetResourcePolicyRouter,
  XAmzTargetCodeBuild20161006ImportSourceCredentials:
    XAmzTargetCodeBuild20161006ImportSourceCredentialsRouter,
  XAmzTargetCodeBuild20161006InvalidateProjectCache:
    XAmzTargetCodeBuild20161006InvalidateProjectCacheRouter,
  XAmzTargetCodeBuild20161006ListBuildBatches: XAmzTargetCodeBuild20161006ListBuildBatchesRouter,
  XAmzTargetCodeBuild20161006ListBuildBatchesForProject:
    XAmzTargetCodeBuild20161006ListBuildBatchesForProjectRouter,
  XAmzTargetCodeBuild20161006ListBuilds: XAmzTargetCodeBuild20161006ListBuildsRouter,
  XAmzTargetCodeBuild20161006ListBuildsForProject:
    XAmzTargetCodeBuild20161006ListBuildsForProjectRouter,
  XAmzTargetCodeBuild20161006ListCuratedEnvironmentImages:
    XAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesRouter,
  XAmzTargetCodeBuild20161006ListProjects: XAmzTargetCodeBuild20161006ListProjectsRouter,
  XAmzTargetCodeBuild20161006ListReportGroups: XAmzTargetCodeBuild20161006ListReportGroupsRouter,
  XAmzTargetCodeBuild20161006ListReports: XAmzTargetCodeBuild20161006ListReportsRouter,
  XAmzTargetCodeBuild20161006ListReportsForReportGroup:
    XAmzTargetCodeBuild20161006ListReportsForReportGroupRouter,
  XAmzTargetCodeBuild20161006ListSharedProjects:
    XAmzTargetCodeBuild20161006ListSharedProjectsRouter,
  XAmzTargetCodeBuild20161006ListSharedReportGroups:
    XAmzTargetCodeBuild20161006ListSharedReportGroupsRouter,
  XAmzTargetCodeBuild20161006ListSourceCredentials:
    XAmzTargetCodeBuild20161006ListSourceCredentialsRouter,
  XAmzTargetCodeBuild20161006PutResourcePolicy: XAmzTargetCodeBuild20161006PutResourcePolicyRouter,
  XAmzTargetCodeBuild20161006RetryBuild: XAmzTargetCodeBuild20161006RetryBuildRouter,
  XAmzTargetCodeBuild20161006RetryBuildBatch: XAmzTargetCodeBuild20161006RetryBuildBatchRouter,
  XAmzTargetCodeBuild20161006StartBuild: XAmzTargetCodeBuild20161006StartBuildRouter,
  XAmzTargetCodeBuild20161006StartBuildBatch: XAmzTargetCodeBuild20161006StartBuildBatchRouter,
  XAmzTargetCodeBuild20161006StopBuild: XAmzTargetCodeBuild20161006StopBuildRouter,
  XAmzTargetCodeBuild20161006StopBuildBatch: XAmzTargetCodeBuild20161006StopBuildBatchRouter,
  XAmzTargetCodeBuild20161006UpdateProject: XAmzTargetCodeBuild20161006UpdateProjectRouter,
  XAmzTargetCodeBuild20161006UpdateProjectVisibility:
    XAmzTargetCodeBuild20161006UpdateProjectVisibilityRouter,
  XAmzTargetCodeBuild20161006UpdateReportGroup: XAmzTargetCodeBuild20161006UpdateReportGroupRouter,
  XAmzTargetCodeBuild20161006UpdateWebhook: XAmzTargetCodeBuild20161006UpdateWebhookRouter,
})
