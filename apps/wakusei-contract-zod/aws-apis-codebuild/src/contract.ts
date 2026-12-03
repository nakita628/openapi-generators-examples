import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BatchDeleteBuildsInputSchema,
  BatchDeleteBuildsOutputSchema,
  BatchGetBuildBatchesInputSchema,
  BatchGetBuildBatchesOutputSchema,
  BatchGetBuildsInputSchema,
  BatchGetBuildsOutputSchema,
  BatchGetProjectsInputSchema,
  BatchGetProjectsOutputSchema,
  BatchGetReportGroupsInputSchema,
  BatchGetReportGroupsOutputSchema,
  BatchGetReportsInputSchema,
  BatchGetReportsOutputSchema,
  BuildBatchFilterSchema,
  CreateProjectInputSchema,
  CreateProjectOutputSchema,
  CreateReportGroupInputSchema,
  CreateReportGroupOutputSchema,
  CreateWebhookInputSchema,
  CreateWebhookOutputSchema,
  DeleteBuildBatchInputSchema,
  DeleteBuildBatchOutputSchema,
  DeleteProjectInputSchema,
  DeleteProjectOutputSchema,
  DeleteReportGroupInputSchema,
  DeleteReportGroupOutputSchema,
  DeleteReportInputSchema,
  DeleteReportOutputSchema,
  DeleteResourcePolicyInputSchema,
  DeleteResourcePolicyOutputSchema,
  DeleteSourceCredentialsInputSchema,
  DeleteSourceCredentialsOutputSchema,
  DeleteWebhookInputSchema,
  DeleteWebhookOutputSchema,
  DescribeCodeCoveragesOutputSchema,
  DescribeTestCasesOutputSchema,
  GetReportGroupTrendInputSchema,
  GetReportGroupTrendOutputSchema,
  GetResourcePolicyInputSchema,
  GetResourcePolicyOutputSchema,
  ImportSourceCredentialsInputSchema,
  ImportSourceCredentialsOutputSchema,
  InvalidateProjectCacheInputSchema,
  InvalidateProjectCacheOutputSchema,
  ListBuildBatchesForProjectOutputSchema,
  ListBuildBatchesOutputSchema,
  ListBuildsForProjectOutputSchema,
  ListBuildsOutputSchema,
  ListCuratedEnvironmentImagesInputSchema,
  ListCuratedEnvironmentImagesOutputSchema,
  ListProjectsOutputSchema,
  ListReportGroupsOutputSchema,
  ListReportsForReportGroupOutputSchema,
  ListReportsOutputSchema,
  ListSharedProjectsOutputSchema,
  ListSharedReportGroupsOutputSchema,
  ListSourceCredentialsInputSchema,
  ListSourceCredentialsOutputSchema,
  NonEmptyStringSchema,
  PercentageSchema,
  ProjectSortByTypeSchema,
  PutResourcePolicyInputSchema,
  PutResourcePolicyOutputSchema,
  ReportCodeCoverageSortByTypeSchema,
  ReportFilterSchema,
  ReportGroupSortByTypeSchema,
  RetryBuildBatchInputSchema,
  RetryBuildBatchOutputSchema,
  RetryBuildInputSchema,
  RetryBuildOutputSchema,
  SharedResourceSortByTypeSchema,
  SortOrderTypeSchema,
  StartBuildBatchInputSchema,
  StartBuildBatchOutputSchema,
  StartBuildInputSchema,
  StartBuildOutputSchema,
  StopBuildBatchInputSchema,
  StopBuildBatchOutputSchema,
  StopBuildInputSchema,
  StopBuildOutputSchema,
  StringSchema,
  TestCaseFilterSchema,
  UpdateProjectInputSchema,
  UpdateProjectOutputSchema,
  UpdateProjectVisibilityInputSchema,
  UpdateProjectVisibilityOutputSchema,
  UpdateReportGroupInputSchema,
  UpdateReportGroupOutputSchema,
  UpdateWebhookInputSchema,
  UpdateWebhookOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetCodeBuild20161006BatchDeleteBuilds: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.BatchDeleteBuilds',
      description: 'Deletes one or more builds.',
      successDescription: 'Success',
    })
    .input(BatchDeleteBuildsInputSchema)
    .output(BatchDeleteBuildsOutputSchema),
  postXAmzTargetCodeBuild20161006BatchGetBuildBatches: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.BatchGetBuildBatches',
      description: 'Retrieves information about one or more batch builds.',
      successDescription: 'Success',
    })
    .input(BatchGetBuildBatchesInputSchema)
    .output(BatchGetBuildBatchesOutputSchema),
  postXAmzTargetCodeBuild20161006BatchGetBuilds: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.BatchGetBuilds',
      description: 'Gets information about one or more builds.',
      successDescription: 'Success',
    })
    .input(BatchGetBuildsInputSchema)
    .output(BatchGetBuildsOutputSchema),
  postXAmzTargetCodeBuild20161006BatchGetProjects: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.BatchGetProjects',
      description: 'Gets information about one or more build projects.',
      successDescription: 'Success',
    })
    .input(BatchGetProjectsInputSchema)
    .output(BatchGetProjectsOutputSchema),
  postXAmzTargetCodeBuild20161006BatchGetReportGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.BatchGetReportGroups',
      description: ' Returns an array of report groups. ',
      successDescription: 'Success',
    })
    .input(BatchGetReportGroupsInputSchema)
    .output(BatchGetReportGroupsOutputSchema),
  postXAmzTargetCodeBuild20161006BatchGetReports: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.BatchGetReports',
      description: ' Returns an array of reports. ',
      successDescription: 'Success',
    })
    .input(BatchGetReportsInputSchema)
    .output(BatchGetReportsOutputSchema),
  postXAmzTargetCodeBuild20161006CreateProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.CreateProject',
      description: 'Creates a build project.',
      successDescription: 'Success',
    })
    .input(CreateProjectInputSchema)
    .output(CreateProjectOutputSchema),
  postXAmzTargetCodeBuild20161006CreateReportGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.CreateReportGroup',
      description: ' Creates a report group. A report group contains a collection of reports. ',
      successDescription: 'Success',
    })
    .input(CreateReportGroupInputSchema)
    .output(CreateReportGroupOutputSchema),
  postXAmzTargetCodeBuild20161006CreateWebhook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.CreateWebhook',
      description:
        '<p>For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, enables CodeBuild to start rebuilding the source code every time a code change is pushed to the repository.</p> <important> <p>If you enable webhooks for an CodeBuild project, and the project is used as a build step in CodePipeline, then two identical builds are created for each commit. One build is triggered through webhooks, and one through CodePipeline. Because billing is on a per-build basis, you are billed for both builds. Therefore, if you are using CodePipeline, we recommend that you disable webhooks in CodeBuild. In the CodeBuild console, clear the Webhook box. For more information, see step 5 in <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/change-project.html#change-project-console">Change a Build Project\'s Settings</a>.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateWebhookInputSchema)
    .output(CreateWebhookOutputSchema),
  postXAmzTargetCodeBuild20161006DeleteBuildBatch: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.DeleteBuildBatch',
      description: 'Deletes a batch build.',
      successDescription: 'Success',
    })
    .input(DeleteBuildBatchInputSchema)
    .output(DeleteBuildBatchOutputSchema),
  postXAmzTargetCodeBuild20161006DeleteProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.DeleteProject',
      description:
        ' Deletes a build project. When you delete a project, its builds are not deleted. ',
      successDescription: 'Success',
    })
    .input(DeleteProjectInputSchema)
    .output(DeleteProjectOutputSchema),
  postXAmzTargetCodeBuild20161006DeleteReport: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.DeleteReport',
      description: ' Deletes a report. ',
      successDescription: 'Success',
    })
    .input(DeleteReportInputSchema)
    .output(DeleteReportOutputSchema),
  postXAmzTargetCodeBuild20161006DeleteReportGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.DeleteReportGroup',
      description:
        'Deletes a report group. Before you delete a report group, you must delete its reports. ',
      successDescription: 'Success',
    })
    .input(DeleteReportGroupInputSchema)
    .output(DeleteReportGroupOutputSchema),
  postXAmzTargetCodeBuild20161006DeleteResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.DeleteResourcePolicy',
      description: ' Deletes a resource policy that is identified by its resource ARN. ',
      successDescription: 'Success',
    })
    .input(DeleteResourcePolicyInputSchema)
    .output(DeleteResourcePolicyOutputSchema),
  postXAmzTargetCodeBuild20161006DeleteSourceCredentials: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.DeleteSourceCredentials',
      description: ' Deletes a set of GitHub, GitHub Enterprise, or Bitbucket source credentials. ',
      successDescription: 'Success',
    })
    .input(DeleteSourceCredentialsInputSchema)
    .output(DeleteSourceCredentialsOutputSchema),
  postXAmzTargetCodeBuild20161006DeleteWebhook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.DeleteWebhook',
      description:
        'For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, stops CodeBuild from rebuilding the source code every time a code change is pushed to the repository.',
      successDescription: 'Success',
    })
    .input(DeleteWebhookInputSchema)
    .output(DeleteWebhookOutputSchema),
  postXAmzTargetCodeBuild20161006DescribeCodeCoverages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.DescribeCodeCoverages',
      description: 'Retrieves one or more code coverage reports.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        reportArn: z.intersection(
          NonEmptyStringSchema,
          z
            .any()
            .meta({ description: ' The ARN of the report for which test cases are returned. ' }),
        ),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies if the results are sorted in ascending or descending order.',
              }),
          )
          .exactOptional(),
        sortBy: z
          .intersection(
            ReportCodeCoverageSortByTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies how the results are sorted. Possible values are:</p> <dl> <dt>FILE_PATH</dt> <dd> <p>The results are sorted by file path.</p> </dd> <dt>LINE_COVERAGE_PERCENTAGE</dt> <dd> <p>The results are sorted by the percentage of lines that are covered.</p> </dd> </dl>',
              }),
          )
          .exactOptional(),
        minLineCoveragePercentage: z
          .intersection(
            PercentageSchema,
            z.any().meta({ description: 'The minimum line coverage percentage to report.' }),
          )
          .exactOptional(),
        maxLineCoveragePercentage: z
          .intersection(
            PercentageSchema,
            z.any().meta({ description: 'The maximum line coverage percentage to report.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeCodeCoveragesOutputSchema),
  postXAmzTargetCodeBuild20161006DescribeTestCases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.DescribeTestCases',
      description: ' Returns a list of details about test cases for a report. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        reportArn: z.intersection(
          StringSchema,
          z
            .any()
            .meta({ description: ' The ARN of the report for which test cases are returned. ' }),
        ),
        filter: z
          .intersection(
            TestCaseFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>TestCaseFilter</code> object used to filter the returned reports. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeTestCasesOutputSchema),
  postXAmzTargetCodeBuild20161006GetReportGroupTrend: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.GetReportGroupTrend',
      description: 'Analyzes and accumulates test report values for the specified test reports.',
      successDescription: 'Success',
    })
    .input(GetReportGroupTrendInputSchema)
    .output(GetReportGroupTrendOutputSchema),
  postXAmzTargetCodeBuild20161006GetResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.GetResourcePolicy',
      description: ' Gets a resource policy that is identified by its resource ARN. ',
      successDescription: 'Success',
    })
    .input(GetResourcePolicyInputSchema)
    .output(GetResourcePolicyOutputSchema),
  postXAmzTargetCodeBuild20161006ImportSourceCredentials: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ImportSourceCredentials',
      description:
        ' Imports the source repository credentials for an CodeBuild project that has its source code stored in a GitHub, GitHub Enterprise, or Bitbucket repository. ',
      successDescription: 'Success',
    })
    .input(ImportSourceCredentialsInputSchema)
    .output(ImportSourceCredentialsOutputSchema),
  postXAmzTargetCodeBuild20161006InvalidateProjectCache: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.InvalidateProjectCache',
      description: 'Resets the cache for a project.',
      successDescription: 'Success',
    })
    .input(InvalidateProjectCacheInputSchema)
    .output(InvalidateProjectCacheOutputSchema),
  postXAmzTargetCodeBuild20161006ListBuildBatches: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListBuildBatches',
      description: 'Retrieves the identifiers of your build batches in the current region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filter: z
          .intersection(
            BuildBatchFilterSchema,
            z
              .any()
              .meta({
                description:
                  'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
              }),
          )
          .exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBuildBatchesOutputSchema),
  postXAmzTargetCodeBuild20161006ListBuildBatchesForProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListBuildBatchesForProject',
      description: 'Retrieves the identifiers of the build batches for a specific project.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        projectName: z
          .intersection(
            NonEmptyStringSchema,
            z.any().meta({ description: 'The name of the project.' }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            BuildBatchFilterSchema,
            z
              .any()
              .meta({
                description:
                  'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
              }),
          )
          .exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBuildBatchesForProjectOutputSchema),
  postXAmzTargetCodeBuild20161006ListBuilds: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListBuilds',
      description: 'Gets a list of build IDs, with each build ID representing a single build.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The order to list build IDs. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build IDs in ascending order by build ID.</p> </li> <li> <p> <code>DESCENDING</code>: List the build IDs in descending order by build ID.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBuildsOutputSchema),
  postXAmzTargetCodeBuild20161006ListBuildsForProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListBuildsForProject',
      description:
        'Gets a list of build identifiers for the specified build project, with each build identifier representing a single build.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        projectName: z.intersection(
          NonEmptyStringSchema,
          z.any().meta({ description: 'The name of the CodeBuild project.' }),
        ),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The order to sort the results in. The results are sorted by build number, not the build identifier. If this is not specified, the results are sorted in descending order.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build identifiers in ascending order, by build number.</p> </li> <li> <p> <code>DESCENDING</code>: List the build identifiers in descending order, by build number.</p> </li> </ul> <p>If the project has more than 100 builds, setting the sort order will result in an error. </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBuildsForProjectOutputSchema),
  postXAmzTargetCodeBuild20161006ListCuratedEnvironmentImages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListCuratedEnvironmentImages',
      description: 'Gets information about Docker images that are managed by CodeBuild.',
      successDescription: 'Success',
    })
    .input(ListCuratedEnvironmentImagesInputSchema)
    .output(ListCuratedEnvironmentImagesOutputSchema),
  postXAmzTargetCodeBuild20161006ListProjects: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListProjects',
      description:
        'Gets a list of build project names, with each build project name representing a single build project.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        sortBy: z
          .intersection(
            ProjectSortByTypeSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The criterion to be used to list build project names. Valid values include:</p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each build project was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when information about each build project was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each build project's name.</p> </li> </ul> <p>Use <code>sortOrder</code> to specify in what order to list the build project names based on the preceding criteria.</p>",
              }),
          )
          .exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The order in which to list build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul> <p>Use <code>sortBy</code> to specify the criterion to be used to list build project names.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProjectsOutputSchema),
  postXAmzTargetCodeBuild20161006ListReportGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListReportGroups',
      description:
        ' Gets a list ARNs for the report groups in the current Amazon Web Services account. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  ' Used to specify the order to sort the list of returned report groups. Valid values are <code>ASCENDING</code> and <code>DESCENDING</code>. ',
              }),
          )
          .exactOptional(),
        sortBy: z
          .intersection(
            ReportGroupSortByTypeSchema,
            z
              .any()
              .meta({
                description:
                  "<p> The criterion to be used to list build report groups. Valid values include: </p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each report group was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when each report group was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each report group's name.</p> </li> </ul>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListReportGroupsOutputSchema),
  postXAmzTargetCodeBuild20161006ListReports: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListReports',
      description:
        ' Returns a list of ARNs for the reports in the current Amazon Web Services account. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p> Specifies the sort order for the list of returned reports. Valid values are: </p> <ul> <li> <p> <code>ASCENDING</code>: return reports in chronological order based on their creation date. </p> </li> <li> <p> <code>DESCENDING</code>: return reports in the reverse chronological order based on their creation date. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            ReportFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>ReportFilter</code> object used to filter the returned reports. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListReportsOutputSchema),
  postXAmzTargetCodeBuild20161006ListReportsForReportGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListReportsForReportGroup',
      description:
        ' Returns a list of ARNs for the reports that belong to a <code>ReportGroup</code>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        reportGroupArn: z.intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                ' The ARN of the report group for which you want to return report ARNs. ',
            }),
        ),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  ' Use to specify whether the results are returned in ascending or descending order. ',
              }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            ReportFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>ReportFilter</code> object used to filter the returned reports. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListReportsForReportGroupOutputSchema),
  postXAmzTargetCodeBuild20161006ListSharedProjects: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListSharedProjects',
      description:
        ' Gets a list of projects that are shared with other Amazon Web Services accounts or users. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .intersection(
            SharedResourceSortByTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p> The criterion to be used to list build projects shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared project was last changed. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The order in which to list shared build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSharedProjectsOutputSchema),
  postXAmzTargetCodeBuild20161006ListSharedReportGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListSharedReportGroups',
      description:
        ' Gets a list of report groups that are shared with other Amazon Web Services accounts or users. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The order in which to list shared report groups. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        sortBy: z
          .intersection(
            SharedResourceSortByTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p> The criterion to be used to list report groups shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared report group was last changed. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSharedReportGroupsOutputSchema),
  postXAmzTargetCodeBuild20161006ListSourceCredentials: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.ListSourceCredentials',
      description: ' Returns a list of <code>SourceCredentialsInfo</code> objects. ',
      successDescription: 'Success',
    })
    .input(ListSourceCredentialsInputSchema)
    .output(ListSourceCredentialsOutputSchema),
  postXAmzTargetCodeBuild20161006PutResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.PutResourcePolicy',
      description:
        ' Stores a resource policy for the ARN of a <code>Project</code> or <code>ReportGroup</code> object. ',
      successDescription: 'Success',
    })
    .input(PutResourcePolicyInputSchema)
    .output(PutResourcePolicyOutputSchema),
  postXAmzTargetCodeBuild20161006RetryBuild: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.RetryBuild',
      description: 'Restarts a build.',
      successDescription: 'Success',
    })
    .input(RetryBuildInputSchema)
    .output(RetryBuildOutputSchema),
  postXAmzTargetCodeBuild20161006RetryBuildBatch: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.RetryBuildBatch',
      description:
        'Restarts a failed batch build. Only batch builds that have failed can be retried.',
      successDescription: 'Success',
    })
    .input(RetryBuildBatchInputSchema)
    .output(RetryBuildBatchOutputSchema),
  postXAmzTargetCodeBuild20161006StartBuild: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.StartBuild',
      description: 'Starts running a build.',
      successDescription: 'Success',
    })
    .input(StartBuildInputSchema)
    .output(StartBuildOutputSchema),
  postXAmzTargetCodeBuild20161006StartBuildBatch: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.StartBuildBatch',
      description: 'Starts a batch build for a project.',
      successDescription: 'Success',
    })
    .input(StartBuildBatchInputSchema)
    .output(StartBuildBatchOutputSchema),
  postXAmzTargetCodeBuild20161006StopBuild: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.StopBuild',
      description: 'Attempts to stop running a build.',
      successDescription: 'Success',
    })
    .input(StopBuildInputSchema)
    .output(StopBuildOutputSchema),
  postXAmzTargetCodeBuild20161006StopBuildBatch: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.StopBuildBatch',
      description: 'Stops a running batch build.',
      successDescription: 'Success',
    })
    .input(StopBuildBatchInputSchema)
    .output(StopBuildBatchOutputSchema),
  postXAmzTargetCodeBuild20161006UpdateProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.UpdateProject',
      description: 'Changes the settings of a build project.',
      successDescription: 'Success',
    })
    .input(UpdateProjectInputSchema)
    .output(UpdateProjectOutputSchema),
  postXAmzTargetCodeBuild20161006UpdateProjectVisibility: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.UpdateProjectVisibility',
      description:
        '<p>Changes the public visibility for a project. The project\'s build results, logs, and artifacts are available to the general public. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/public-builds.html">Public build projects</a> in the <i>CodeBuild User Guide</i>.</p> <important> <p>The following should be kept in mind when making your projects public:</p> <ul> <li> <p>All of a project\'s build results, logs, and artifacts, including builds that were run when the project was private, are available to the general public.</p> </li> <li> <p>All build logs and artifacts are available to the public. Environment variables, source code, and other sensitive information may have been output to the build logs and artifacts. You must be careful about what information is output to the build logs. Some best practice are:</p> <ul> <li> <p>Do not store sensitive values, especially Amazon Web Services access key IDs and secret access keys, in environment variables. We recommend that you use an Amazon EC2 Systems Manager Parameter Store or Secrets Manager to store sensitive values.</p> </li> <li> <p>Follow <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/webhooks.html#webhook-best-practices">Best practices for using webhooks</a> in the <i>CodeBuild User Guide</i> to limit which entities can trigger a build, and do not store the buildspec in the project itself, to ensure that your webhooks are as secure as possible.</p> </li> </ul> </li> <li> <p>A malicious user can use public builds to distribute malicious artifacts. We recommend that you review all pull requests to verify that the pull request is a legitimate change. We also recommend that you validate any artifacts with their checksums to make sure that the correct artifacts are being downloaded.</p> </li> </ul> </important>',
      successDescription: 'Success',
    })
    .input(UpdateProjectVisibilityInputSchema)
    .output(UpdateProjectVisibilityOutputSchema),
  postXAmzTargetCodeBuild20161006UpdateReportGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.UpdateReportGroup',
      description: ' Updates a report group. ',
      successDescription: 'Success',
    })
    .input(UpdateReportGroupInputSchema)
    .output(UpdateReportGroupOutputSchema),
  postXAmzTargetCodeBuild20161006UpdateWebhook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeBuild_20161006.UpdateWebhook',
      description:
        '<p> Updates the webhook associated with an CodeBuild build project. </p> <note> <p> If you use Bitbucket for your repository, <code>rotateSecret</code> is ignored. </p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateWebhookInputSchema)
    .output(UpdateWebhookOutputSchema),
}
