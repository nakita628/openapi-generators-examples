import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(' Maximum number of records to list in a single response. '),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
            ),
          ),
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
      v.object({
        name: v.optional(v.pipe(v.string(), v.description(' Name of the project. '))),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
            ),
          ),
        ),
        snapshotId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
            ),
          ),
        ),
        contents: v.optional(v.pipe(v.string(), v.description(' Binary file data. '))),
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
    .input(
      v.object({ projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')) }),
    )
    .output(DeleteProjectResultSchema),
  getBundlesBundleId: oc
    .route({
      method: 'GET',
      path: '/bundles/{bundleId}',
      description: ' Get the bundle details for the requested bundle id. ',
      successDescription: 'Success',
    })
    .input(v.object({ bundleId: v.pipe(v.string(), v.description(' Unique bundle identifier. ')) }))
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
      v.object({
        bundleId: v.pipe(v.string(), v.description(' Unique bundle identifier. ')),
        projectId: v.optional(v.pipe(v.string(), v.description(' Unique project identifier. '))),
        platform: v.optional(
          v.pipe(
            v.picklist(['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT']),
            v.description(' Developer desktop or target mobile app or website platform. '),
          ),
        ),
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
      v.object({
        projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')),
        syncFromResources: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(
      v.object({ projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')) }),
    )
    .output(ExportProjectResultSchema),
  getBundles: oc
    .route({
      method: 'GET',
      path: '/bundles',
      description: ' List all available bundles. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(' Maximum number of records to list in a single response. '),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
            ),
          ),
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
      v.object({
        projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')),
        contents: v.optional(v.pipe(v.string(), v.description(' Binary file data. '))),
      }),
    )
    .output(UpdateProjectResultSchema),
}
