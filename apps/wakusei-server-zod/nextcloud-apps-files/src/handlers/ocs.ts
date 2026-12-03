import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          editors: z.record(
            z.string(),
            z.object({
              id: z.string(),
              name: z.string(),
              mimetypes: z.array(z.string()),
              optionalMimetypes: z.array(z.string()),
              secure: z.boolean(),
            }),
          ),
          creators: z.record(
            z.string(),
            z.object({
              id: z.string(),
              editor: z.string(),
              name: z.string(),
              extension: z.string(),
              templates: z.boolean(),
              mimetypes: z.array(z.string()),
            }),
          ),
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
  .input(z.object({ editorId: z.string().min(1), creatorId: z.string().min(1) }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          templates: z.record(
            z.string(),
            z.object({
              id: z.string(),
              title: z.string(),
              preview: z.string().nullable(),
              extension: z.string(),
              mimetype: z.string(),
            }),
          ),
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
    z.object({
      path: z.string().min(1).meta({ description: 'Path of the file' }),
      editorId: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'ID of the editor' })
        .exactOptional(),
      fileId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .default(null)
        .meta({ description: 'ID of the file' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }) }))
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
    z.object({
      path: z.string().min(1).meta({ description: 'Path of the file' }),
      editorId: z.string().min(1).meta({ description: 'ID of the editor' }),
      creatorId: z.string().min(1).meta({ description: 'ID of the creator' }),
      templateId: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'ID of the template' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }) }))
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
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.array(TemplateFileCreatorWithTemplatesSchema) }),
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
  .input(z.object({ fileId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), TemplateFieldSchema) }),
    }),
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
    z.object({
      filePath: z.string().meta({ description: 'Path of the file' }),
      templatePath: z
        .string()
        .default('')
        .meta({ description: 'Name of the template' })
        .exactOptional(),
      templateType: z
        .string()
        .default('user')
        .meta({ description: 'Type of the template' })
        .exactOptional(),
      templateFields: z
        .array(TemplateFieldSchema)
        .default([])
        .meta({ description: 'Fields of the template' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TemplateFileSchema }) }))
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
    z.object({
      templatePath: z
        .string()
        .default('')
        .meta({ description: 'Path of the template directory' })
        .exactOptional(),
      copySystemTemplates: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether to copy the system templates to the template directory' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          template_path: z.string(),
          templates: z.array(TemplateFileCreatorSchema),
        }),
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
    z.object({
      recipient: z.string().meta({ description: 'Username of the recipient' }),
      path: z.string().meta({ description: 'Path of the file' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1TransferownershipId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/transferownership/{id}',
    tags: ['transfer_ownership'],
    summary: 'Accept an ownership transfer',
    successDescription: 'Ownership transfer accepted successfully',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFilesApiV1TransferownershipId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/files/api/v1/transferownership/{id}',
    tags: ['transfer_ownership'],
    summary: 'Reject an ownership transfer',
    successDescription: 'Ownership transfer rejected successfully',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsFilesApiV1Openlocaleditor = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/files/api/v1/openlocaleditor',
    tags: ['open_local_editor'],
    summary: 'Create a local editor',
    successDescription: 'Local editor returned',
  })
  .input(z.object({ path: z.string().min(1).meta({ description: 'Path of the file' }) }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          userId: z.string().nullable(),
          pathHash: z.string(),
          expirationTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          token: z.string(),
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
    z.object({
      token: z.string().min(1),
      path: z.string().min(1).meta({ description: 'Path of the file' }),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          userId: z.string(),
          pathHash: z.string(),
          expirationTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          token: z.string(),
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
    z.object({
      path: z.string().default('/').exactOptional(),
      depth: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      withParents: z.stringbool().default(false).exactOptional(),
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
    z.object({
      fileId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the file to be converted' }),
      targetMimeType: z
        .string()
        .meta({ description: 'The MIME type to which you want to convert the file' }),
      destination: z
        .string()
        .nullable()
        .default(null)
        .meta({
          description:
            'The target path of the converted file. Written to a temporary file if left empty',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          path: z.string(),
          fileId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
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
    z.object({
      fileId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the opened file or folder' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
