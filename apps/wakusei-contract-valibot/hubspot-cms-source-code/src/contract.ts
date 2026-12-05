import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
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
    .input(
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    ),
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
    .input(
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    )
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
    .input(
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    )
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
    .input(
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    ),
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
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
        properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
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
    .input(
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    ),
}
