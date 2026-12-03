import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ActionResponseSchema,
  AssetFileMetadataSchema,
  FileExtractRequestSchema,
  TaskLocatorSchema,
} from './components'

export const contract = {
  postCmsSourceCode202609ExtractAsync: oc
    .route({
      method: 'POST',
      path: '/cms/source-code/2026-09/extract/async',
      tags: ['Advanced'],
      summary: 'Extract a zip file',
      description:
        'Extract a zip file in the developer file system. Extraction status can be checked with the `/extract/async/tasks/taskId/status` endpoint below.',
      successStatus: 202,
      successDescription: 'accepted',
    })
    .input(FileExtractRequestSchema)
    .output(TaskLocatorSchema),
  getCmsSourceCode202609ExtractAsyncTasksTaskIdStatus: oc
    .route({
      method: 'GET',
      path: '/cms/source-code/2026-09/extract/async/tasks/{taskId}/status',
      tags: ['Advanced'],
      summary: 'Get extraction status',
      description:
        'Get the status of an extraction by the `taskId` returned from the initial `extract/async` request.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        taskId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ActionResponseSchema),
  getCmsSourceCode202609EnvironmentContentPath: oc
    .route({
      method: 'GET',
      path: '/cms/source-code/2026-09/{environment}/content/{path}',
      tags: ['Basic'],
      summary: 'Download a file',
      description:
        'Downloads the byte contents of the file at the specified path in the specified environment.',
    })
    .input(type({ environment: type('string'), path: type('string').and(/.+/) })),
  postCmsSourceCode202609EnvironmentContentPath: oc
    .route({
      method: 'POST',
      path: '/cms/source-code/2026-09/{environment}/content/{path}',
      tags: ['Advanced'],
      summary: 'Create a file',
      description:
        'Creates a file at the specified path in the specified environment. Accepts multipart/form-data content type. Throws an error if a file already exists at the specified path.',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .input(type({ environment: type('string'), path: type('string').and(/.+/) }))
    .output(AssetFileMetadataSchema),
  putCmsSourceCode202609EnvironmentContentPath: oc
    .route({
      method: 'PUT',
      path: '/cms/source-code/2026-09/{environment}/content/{path}',
      tags: ['Advanced'],
      summary: 'Create or update a file',
      description:
        'Upserts a file at the specified path in the specified environment. Accepts multipart/form-data content type.',
      successDescription: 'successful operation',
    })
    .input(type({ environment: type('string'), path: type('string').and(/.+/) }))
    .output(AssetFileMetadataSchema),
  deleteCmsSourceCode202609EnvironmentContentPath: oc
    .route({
      method: 'DELETE',
      path: '/cms/source-code/2026-09/{environment}/content/{path}',
      tags: ['Basic'],
      summary: 'Delete a file',
      description: 'Deletes the file at the specified path in the specified environment.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(type({ environment: type('string'), path: type('string').and(/.+/) })),
  getCmsSourceCode202609EnvironmentMetadataPath: oc
    .route({
      method: 'GET',
      path: '/cms/source-code/2026-09/{environment}/metadata/{path}',
      tags: ['Basic'],
      summary: 'Get the metadata for a file',
      description:
        'Gets the metadata object for the file at the specified path in the specified environment.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        environment: type('string'),
        path: type('string').and(/.+/),
        'properties?': type('string'),
      }),
    )
    .output(AssetFileMetadataSchema),
  postCmsSourceCode202609EnvironmentValidatePath: oc
    .route({
      method: 'POST',
      path: '/cms/source-code/2026-09/{environment}/validate/{path}',
      tags: ['Advanced'],
      summary: 'Validate the contents of a file',
      description:
        'Validates the file contents passed to the endpoint given a specified path and environment. Accepts multipart/form-data content type.',
      successStatus: 201,
    })
    .input(type({ environment: type('string').and(/.+/), path: type('string').and(/.+/) })),
}
