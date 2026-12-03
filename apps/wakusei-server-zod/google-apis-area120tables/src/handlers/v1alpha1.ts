import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BatchCreateRowsResponseSchema,
  BatchUpdateRowsResponseSchema,
  CreateRowRequestSchema,
  EmptySchema,
  ListRowsResponseSchema,
  ListTablesResponseSchema,
  ListWorkspacesResponseSchema,
  RowSchema,
  UpdateRowRequestSchema,
  WorkspaceSchema,
} from '../components'

export const getV1alpha1Tables = os
  .route({
    method: 'GET',
    path: '/v1alpha1/tables',
    tags: ['tables'],
    description: 'Lists tables for the user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1Workspaces = os
  .route({
    method: 'GET',
    path: '/v1alpha1/workspaces',
    tags: ['workspaces'],
    description: 'Lists workspaces for the user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListWorkspacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1Name = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}',
    tags: ['workspaces'],
    description: 'Gets a workspace. Returns NOT_FOUND if the workspace does not exist.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      view: z.enum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']).exactOptional(),
    }),
  )
  .output(WorkspaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1alpha1Name = os
  .route({
    method: 'DELETE',
    path: '/v1alpha1/{name}',
    tags: ['tables'],
    description: 'Deletes a row.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1alpha1Name = os
  .route({
    method: 'PATCH',
    path: '/v1alpha1/{name}',
    tags: ['tables'],
    description: 'Updates a row.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      view: z.enum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']).exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'Time when the row was created.' })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({ description: 'Time when the row was last updated.' })
        .exactOptional(),
      values: z
        .record(z.string(), z.any())
        .meta({
          description:
            'The values of the row. This is a map of column key to value. Key is user entered name(default) or the internal column id based on the view in the request.',
        })
        .exactOptional(),
    }),
  )
  .output(RowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentRows = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/rows',
    tags: ['tables'],
    description: 'Lists rows in a table. Returns NOT_FOUND if the table does not exist.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      view: z.enum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']).exactOptional(),
    }),
  )
  .output(ListRowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentRows = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/rows',
    tags: ['tables'],
    description: 'Creates a row.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      view: z.enum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']).exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'Time when the row was created.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The resource name of the row. Row names have the form `tables/{table}/rows/{row}`. The name is ignored when creating a row.',
        })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({ description: 'Time when the row was last updated.' })
        .exactOptional(),
      values: z
        .record(z.string(), z.any())
        .meta({
          description:
            'The values of the row. This is a map of column key to value. Key is user entered name(default) or the internal column id based on the view in the request.',
        })
        .exactOptional(),
    }),
  )
  .output(RowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentRowsBatchCreate = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/rows:batchCreate',
    tags: ['tables'],
    description: 'Creates multiple rows.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      requests: z
        .array(CreateRowRequestSchema)
        .meta({
          description:
            'Required. The request message specifying the rows to create. A maximum of 500 rows can be created in a single batch.',
        })
        .exactOptional(),
    }),
  )
  .output(BatchCreateRowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentRowsBatchDelete = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/rows:batchDelete',
    tags: ['tables'],
    description: 'Deletes multiple rows.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      names: z
        .array(z.string())
        .meta({
          description:
            'Required. The names of the rows to delete. All rows must belong to the parent table or else the entire batch will fail. A maximum of 500 rows can be deleted in a batch. Format: tables/{table}/rows/{row}',
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentRowsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/rows:batchUpdate',
    tags: ['tables'],
    description: 'Updates multiple rows.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      requests: z
        .array(UpdateRowRequestSchema)
        .meta({
          description:
            'Required. The request messages specifying the rows to update. A maximum of 500 rows can be modified in a single batch.',
        })
        .exactOptional(),
    }),
  )
  .output(BatchUpdateRowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
