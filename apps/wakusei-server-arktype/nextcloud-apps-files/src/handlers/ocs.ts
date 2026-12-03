import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FolderTreeSchema,
  OCSMetaSchema,
  TemplateFieldSchema,
  TemplateFileCreatorSchema,
  TemplateFileCreatorWithTemplatesSchema,
  TemplateFileSchema,
} from '../components'

export const getOcsV2PhpAppsFilesApiV1DirectEditing = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files/api/v1/directEditing',
    tags: ['direct_editing'],
    summary: 'Get the direct editing capabilities',
    successDescription: 'Direct editing capabilities returned',
  })
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          editors: type({
            '[string]': type({
              id: 'string',
              name: 'string',
              mimetypes: 'string[]',
              optionalMimetypes: 'string[]',
              secure: 'boolean',
            }),
          }),
          creators: type({
            '[string]': type({
              id: 'string',
              editor: 'string',
              name: 'string',
              extension: 'string',
              templates: 'boolean',
              mimetypes: 'string[]',
            }),
          }),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files/api/v1/directEditing/templates/{editorId}/{creatorId}',
    tags: ['direct_editing'],
    summary: 'Get the templates for direct editing',
    successDescription: 'Templates returned',
  })
  .input(
    type({
      editorId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      creatorId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          templates: type({
            '[string]': type({
              id: 'string',
              title: 'string',
              preview: 'string | null',
              extension: 'string',
              mimetype: 'string',
            }),
          }),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1DirectEditingOpen = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/directEditing/open',
    tags: ['direct_editing'],
    summary: 'Open a file for direct editing',
    successDescription: 'URL for direct editing returned',
  })
  .input(
    type({
      path: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Path of the file'),
      'editorId?': type('string | null').describe('ID of the editor'),
      'fileId?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('ID of the file'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ url: 'string' }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1DirectEditingCreate = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/directEditing/create',
    tags: ['direct_editing'],
    summary: 'Create a file for direct editing',
    successDescription: 'URL for direct editing returned',
  })
  .input(
    type({
      path: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Path of the file'),
      editorId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('ID of the editor'),
      creatorId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('ID of the creator'),
      'templateId?': type('string | null').describe('ID of the template'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ url: 'string' }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesApiV1Templates = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files/api/v1/templates',
    tags: ['template'],
    summary: 'List the available templates',
    successDescription: 'Available templates returned',
  })
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type(TemplateFileCreatorWithTemplatesSchema).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files/api/v1/templates/fields/{fileId}',
    tags: ['template'],
    summary: 'List the fields for the template specified by the given file ID',
    successDescription: 'Fields returned',
  })
  .input(
    type({
      fileId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': TemplateFieldSchema }) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1TemplatesCreate = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/templates/create',
    tags: ['template'],
    summary: 'Create a template',
    successDescription: 'Template created successfully',
  })
  .input(
    type({
      filePath: type('string').describe('Path of the file'),
      'templatePath?': type('string').describe('Name of the template'),
      'templateType?': type('string').describe('Type of the template'),
      'templateFields?': type(TemplateFieldSchema).array().describe('Fields of the template'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: TemplateFileSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1TemplatesPath = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/templates/path',
    tags: ['template'],
    summary: 'Initialize the template directory',
    successDescription: 'Template directory initialized successfully',
  })
  .input(
    type({
      'templatePath?': type('string').describe('Path of the template directory'),
      'copySystemTemplates?': type('boolean').describe(
        'Whether to copy the system templates to the template directory',
      ),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ template_path: 'string', templates: type(TemplateFileCreatorSchema).array() }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1Transferownership = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/transferownership',
    tags: ['transfer_ownership'],
    summary: 'Transfer the ownership to another user',
    successDescription: 'Ownership transferred successfully',
  })
  .input(
    type({
      recipient: type('string').describe('Username of the recipient'),
      path: type('string').describe('Path of the file'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1TransferownershipId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/transferownership/{id}',
    tags: ['transfer_ownership'],
    summary: 'Accept an ownership transfer',
    successDescription: 'Ownership transfer accepted successfully',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFilesApiV1TransferownershipId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/files/api/v1/transferownership/{id}',
    tags: ['transfer_ownership'],
    summary: 'Reject an ownership transfer',
    successDescription: 'Ownership transfer rejected successfully',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1Openlocaleditor = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/openlocaleditor',
    tags: ['open_local_editor'],
    summary: 'Create a local editor',
    successDescription: 'Local editor returned',
  })
  .input(
    type({
      path: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Path of the file'),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          userId: 'string | null',
          pathHash: 'string',
          expirationTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          token: 'string',
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1OpenlocaleditorToken = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/openlocaleditor/{token}',
    tags: ['open_local_editor'],
    summary: 'Validate a local editor',
    successDescription: 'Local editor validated successfully',
  })
  .input(
    type({
      token: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      path: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Path of the file'),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          userId: 'string',
          pathHash: 'string',
          expirationTime: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          token: 'string',
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsFilesApiV1FolderTree = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files/api/v1/folder-tree',
    tags: ['api'],
    summary: 'Returns the folder tree of the user',
    successDescription: 'Folder tree returned successfully',
  })
  .input(
    type({
      'path?': type('string'),
      'depth?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'withParents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(FolderTreeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1Convert = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/convert',
    tags: ['conversion_api'],
    summary: 'Converts a file from one MIME type to another',
    successStatus: 201,
    successDescription: 'File was converted and written to the destination or temporary file',
  })
  .input(
    type({
      fileId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the file to be converted'),
      targetMimeType: type('string').describe(
        'The MIME type to which you want to convert the file',
      ),
      'destination?': type('string | null').describe(
        'The target path of the converted file. Written to a temporary file if left empty',
      ),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          path: 'string',
          fileId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1Opened = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/opened',
    tags: ['opened'],
    summary: 'Report that the current user opened a file or folder',
    description:
      'Clients call this when the user actually opens a node, not when they read its content (sync, previews, downloads). Apps can listen to it to know what the user works with. It is for statistics only: clients send it when they choose to, so it must not be relied on for access or auditing.',
    successDescription: 'Open reported',
  })
  .input(
    type({
      fileId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the opened file or folder'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
