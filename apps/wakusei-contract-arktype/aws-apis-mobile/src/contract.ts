import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CreateProjectResultSchema,
  DeleteProjectResultSchema,
  DescribeBundleResultSchema,
  DescribeProjectResultSchema,
  ExportBundleResultSchema,
  ExportProjectResultSchema,
  ListBundlesResultSchema,
  ListProjectsResultSchema,
  UpdateProjectResultSchema,
} from './components'

export const contract = {
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects',
      description: ' Lists projects in AWS Mobile Hub. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(' Maximum number of records to list in a single response. '),
        'nextToken?': type('string').describe(
          ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
        ),
      }),
    )
    .output(ListProjectsResultSchema),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects',
      description: ' Creates an AWS Mobile Hub project. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'name?': type('string').describe(' Name of the project. '),
        'region?': type('string').describe(
          ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
        ),
        'snapshotId?': type('string').describe(
          ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
        ),
        'contents?': type('string').describe(' Binary file data. '),
      }),
    )
    .output(CreateProjectResultSchema),
  deleteProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}',
      description: ' Delets a project in AWS Mobile Hub. ',
      successDescription: 'Success',
    })
    .input(type({ projectId: type('string').describe(' Unique project identifier. ') }))
    .output(DeleteProjectResultSchema),
  getBundlesBundleId: oc
    .route({
      method: 'GET',
      path: '/bundles/{bundleId}',
      description: ' Get the bundle details for the requested bundle id. ',
      successDescription: 'Success',
    })
    .input(type({ bundleId: type('string').describe(' Unique bundle identifier. ') }))
    .output(DescribeBundleResultSchema),
  postBundlesBundleId: oc
    .route({
      method: 'POST',
      path: '/bundles/{bundleId}',
      description:
        ' Generates customized software development kit (SDK) and or tool packages used to integrate mobile web or mobile app clients with backend AWS resources. ',
      successDescription: 'Success',
    })
    .input(
      type({
        bundleId: type('string').describe(' Unique bundle identifier. '),
        'projectId?': type('string').describe(' Unique project identifier. '),
        'platform?': type(
          "'OSX' | 'WINDOWS' | 'LINUX' | 'OBJC' | 'SWIFT' | 'ANDROID' | 'JAVASCRIPT'",
        ).describe(' Developer desktop or target mobile app or website platform. '),
      }),
    )
    .output(ExportBundleResultSchema),
  getProjectProjectId: oc
    .route({
      method: 'GET',
      path: '/project#projectId',
      description: ' Gets details about a project in AWS Mobile Hub. ',
      successDescription: 'Success',
    })
    .input(
      type({
        projectId: type('string').describe(' Unique project identifier. '),
        'syncFromResources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DescribeProjectResultSchema),
  postExportsProjectId: oc
    .route({
      method: 'POST',
      path: '/exports/{projectId}',
      description:
        ' Exports project configuration to a snapshot which can be downloaded and shared. Note that mobile app push credentials are encrypted in exported projects, so they can only be shared successfully within the same AWS account. ',
      successDescription: 'Success',
    })
    .input(type({ projectId: type('string').describe(' Unique project identifier. ') }))
    .output(ExportProjectResultSchema),
  getBundles: oc
    .route({
      method: 'GET',
      path: '/bundles',
      description: ' List all available bundles. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(' Maximum number of records to list in a single response. '),
        'nextToken?': type('string').describe(
          ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
        ),
      }),
    )
    .output(ListBundlesResultSchema),
  postUpdateProjectId: oc
    .route({
      method: 'POST',
      path: '/update#projectId',
      description: ' Update an existing project. ',
      successDescription: 'Success',
    })
    .input(
      type({
        projectId: type('string').describe(' Unique project identifier. '),
        'contents?': type('string').describe(' Binary file data. '),
      }),
    )
    .output(UpdateProjectResultSchema),
}
