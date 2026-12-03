import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: ' Maximum number of records to list in a single response. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
          })
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: ' Name of the project. ' }).exactOptional(),
        region: z
          .string()
          .meta({
            description:
              ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
          })
          .exactOptional(),
        snapshotId: z
          .string()
          .meta({
            description:
              ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
          })
          .exactOptional(),
        contents: z.string().meta({ description: ' Binary file data. ' }).exactOptional(),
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
      z.object({ projectId: z.string().meta({ description: ' Unique project identifier. ' }) }),
    )
    .output(DeleteProjectResultSchema),
  getBundlesBundleId: oc
    .route({
      method: 'GET',
      path: '/bundles/{bundleId}',
      description: ' Get the bundle details for the requested bundle id. ',
      successDescription: 'Success',
    })
    .input(z.object({ bundleId: z.string().meta({ description: ' Unique bundle identifier. ' }) }))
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
      z.object({
        bundleId: z.string().meta({ description: ' Unique bundle identifier. ' }),
        projectId: z.string().meta({ description: ' Unique project identifier. ' }).exactOptional(),
        platform: z
          .enum(['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT'])
          .meta({ description: ' Developer desktop or target mobile app or website platform. ' })
          .exactOptional(),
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
      z.object({
        projectId: z.string().meta({ description: ' Unique project identifier. ' }),
        syncFromResources: z.stringbool().exactOptional(),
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
      z.object({ projectId: z.string().meta({ description: ' Unique project identifier. ' }) }),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: ' Maximum number of records to list in a single response. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
          })
          .exactOptional(),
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
      z.object({
        projectId: z.string().meta({ description: ' Unique project identifier. ' }),
        contents: z.string().meta({ description: ' Binary file data. ' }).exactOptional(),
      }),
    )
    .output(UpdateProjectResultSchema),
}
