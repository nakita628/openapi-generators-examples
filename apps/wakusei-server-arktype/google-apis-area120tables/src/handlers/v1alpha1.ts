import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'view?': type("'VIEW_UNSPECIFIED' | 'COLUMN_ID_VIEW'"),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'view?': type("'VIEW_UNSPECIFIED' | 'COLUMN_ID_VIEW'"),
      'createTime?': type('string').describe('Time when the row was created.'),
      'updateTime?': type('string').describe('Time when the row was last updated.'),
      'values?': type({ '[string]': 'unknown' }).describe(
        'The values of the row. This is a map of column key to value. Key is user entered name(default) or the internal column id based on the view in the request.',
      ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'view?': type("'VIEW_UNSPECIFIED' | 'COLUMN_ID_VIEW'"),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'view?': type("'VIEW_UNSPECIFIED' | 'COLUMN_ID_VIEW'"),
      'createTime?': type('string').describe('Time when the row was created.'),
      'name?': type('string').describe(
        'The resource name of the row. Row names have the form `tables/{table}/rows/{row}`. The name is ignored when creating a row.',
      ),
      'updateTime?': type('string').describe('Time when the row was last updated.'),
      'values?': type({ '[string]': 'unknown' }).describe(
        'The values of the row. This is a map of column key to value. Key is user entered name(default) or the internal column id based on the view in the request.',
      ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(CreateRowRequestSchema)
        .array()
        .describe(
          'Required. The request message specifying the rows to create. A maximum of 500 rows can be created in a single batch.',
        ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'names?': type('string[]').describe(
        'Required. The names of the rows to delete. All rows must belong to the parent table or else the entire batch will fail. A maximum of 500 rows can be deleted in a batch. Format: tables/{table}/rows/{row}',
      ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(UpdateRowRequestSchema)
        .array()
        .describe(
          'Required. The request messages specifying the rows to update. A maximum of 500 rows can be modified in a single batch.',
        ),
    }),
  )
  .output(BatchUpdateRowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
