import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  FolderTreeSchema,
  OCSMetaSchema,
  TemplateFieldSchema,
  TemplateFileCreatorSchema,
  TemplateFileCreatorWithTemplatesSchema,
  TemplateFileSchema,
} from './components'

export const contract = {
  getIndexPhpAppsFilesApiV1ThumbnailXYFile: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/files/api/v1/thumbnail/{x}/{y}/{file}',
      tags: ['api'],
      summary: 'Gets a thumbnail of the specified file',
      deprecated: true,
      successDescription: 'Thumbnail returned',
    })
    .input(
      v.object({
        x: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        file: v.pipe(v.string(), v.regex(/^.+$/)),
      }),
    ),
  getOcsV2PhpAppsFilesApiV1DirectEditing: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files/api/v1/directEditing',
      tags: ['direct_editing'],
      summary: 'Get the direct editing capabilities',
      successDescription: 'Direct editing capabilities returned',
    })
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            editors: v.record(
              v.string(),
              v.object({
                id: v.string(),
                name: v.string(),
                mimetypes: v.array(v.string()),
                optionalMimetypes: v.array(v.string()),
                secure: v.boolean(),
              }),
            ),
            creators: v.record(
              v.string(),
              v.object({
                id: v.string(),
                editor: v.string(),
                name: v.string(),
                extension: v.string(),
                templates: v.boolean(),
                mimetypes: v.array(v.string()),
              }),
            ),
          }),
        }),
      }),
    ),
  getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files/api/v1/directEditing/templates/{editorId}/{creatorId}',
      tags: ['direct_editing'],
      summary: 'Get the templates for direct editing',
      successDescription: 'Templates returned',
    })
    .input(
      v.object({
        editorId: v.pipe(v.string(), v.minCodePoints(1)),
        creatorId: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            templates: v.record(
              v.string(),
              v.object({
                id: v.string(),
                title: v.string(),
                preview: v.nullable(v.string()),
                extension: v.string(),
                mimetype: v.string(),
              }),
            ),
          }),
        }),
      }),
    ),
  postOcsV2PhpAppsFilesApiV1DirectEditingOpen: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files/api/v1/directEditing/open',
      tags: ['direct_editing'],
      summary: 'Open a file for direct editing',
      successDescription: 'URL for direct editing returned',
    })
    .input(
      v.object({
        path: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Path of the file')),
        editorId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the editor'),
        ),
        fileId: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            null,
          ),
          v.description('ID of the file'),
        ),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ url: v.string() }) }) }),
    ),
  postOcsV2PhpAppsFilesApiV1DirectEditingCreate: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files/api/v1/directEditing/create',
      tags: ['direct_editing'],
      summary: 'Create a file for direct editing',
      successDescription: 'URL for direct editing returned',
    })
    .input(
      v.object({
        path: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Path of the file')),
        editorId: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ID of the editor')),
        creatorId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('ID of the creator'),
        ),
        templateId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the template'),
        ),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ url: v.string() }) }) }),
    ),
  getOcsV2PhpAppsFilesApiV1Templates: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files/api/v1/templates',
      tags: ['template'],
      summary: 'List the available templates',
      successDescription: 'Available templates returned',
    })
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.array(TemplateFileCreatorWithTemplatesSchema),
        }),
      }),
    ),
  getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files/api/v1/templates/fields/{fileId}',
      tags: ['template'],
      summary: 'List the fields for the template specified by the given file ID',
      successDescription: 'Fields returned',
    })
    .input(
      v.object({
        fileId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), TemplateFieldSchema) }),
      }),
    ),
  postOcsV2PhpAppsFilesApiV1TemplatesCreate: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files/api/v1/templates/create',
      tags: ['template'],
      summary: 'Create a template',
      successDescription: 'Template created successfully',
    })
    .input(
      v.object({
        filePath: v.pipe(v.string(), v.description('Path of the file')),
        templatePath: v.pipe(v.optional(v.string(), ''), v.description('Name of the template')),
        templateType: v.pipe(v.optional(v.string(), 'user'), v.description('Type of the template')),
        templateFields: v.pipe(
          v.optional(v.array(TemplateFieldSchema), []),
          v.description('Fields of the template'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TemplateFileSchema }) })),
  postOcsV2PhpAppsFilesApiV1TemplatesPath: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files/api/v1/templates/path',
      tags: ['template'],
      summary: 'Initialize the template directory',
      successDescription: 'Template directory initialized successfully',
    })
    .input(
      v.object({
        templatePath: v.pipe(
          v.optional(v.string(), ''),
          v.description('Path of the template directory'),
        ),
        copySystemTemplates: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to copy the system templates to the template directory'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            template_path: v.string(),
            templates: v.array(TemplateFileCreatorSchema),
          }),
        }),
      }),
    ),
  postOcsV2PhpAppsFilesApiV1Transferownership: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files/api/v1/transferownership',
      tags: ['transfer_ownership'],
      summary: 'Transfer the ownership to another user',
      successDescription: 'Ownership transferred successfully',
    })
    .input(
      v.object({
        recipient: v.pipe(v.string(), v.description('Username of the recipient')),
        path: v.pipe(v.string(), v.description('Path of the file')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
  postOcsV2PhpAppsFilesApiV1TransferownershipId: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files/api/v1/transferownership/{id}',
      tags: ['transfer_ownership'],
      summary: 'Accept an ownership transfer',
      successDescription: 'Ownership transfer accepted successfully',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
  deleteOcsV2PhpAppsFilesApiV1TransferownershipId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/files/api/v1/transferownership/{id}',
      tags: ['transfer_ownership'],
      summary: 'Reject an ownership transfer',
      successDescription: 'Ownership transfer rejected successfully',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
  postOcsV2PhpAppsFilesApiV1Openlocaleditor: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files/api/v1/openlocaleditor',
      tags: ['open_local_editor'],
      summary: 'Create a local editor',
      successDescription: 'Local editor returned',
    })
    .input(
      v.object({
        path: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Path of the file')),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            userId: v.nullable(v.string()),
            pathHash: v.string(),
            expirationTime: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            token: v.string(),
          }),
        }),
      }),
    ),
  postOcsV2PhpAppsFilesApiV1OpenlocaleditorToken: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files/api/v1/openlocaleditor/{token}',
      tags: ['open_local_editor'],
      summary: 'Validate a local editor',
      successDescription: 'Local editor validated successfully',
    })
    .input(
      v.object({
        token: v.pipe(v.string(), v.minCodePoints(1)),
        path: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Path of the file')),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            userId: v.string(),
            pathHash: v.string(),
            expirationTime: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            token: v.string(),
          }),
        }),
      }),
    ),
  getOcsV2PhpAppsFilesApiV1FolderTree: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files/api/v1/folder-tree',
      tags: ['api'],
      summary: 'Returns the folder tree of the user',
      successDescription: 'Folder tree returned successfully',
    })
    .input(
      v.object({
        path: v.optional(v.optional(v.string(), '/')),
        depth: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
        ),
        withParents: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(FolderTreeSchema),
  postOcsV2PhpAppsFilesApiV1Convert: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/files/api/v1/convert',
      tags: ['conversion_api'],
      summary: 'Converts a file from one MIME type to another',
      successStatus: 201,
      successDescription: 'File was converted and written to the destination or temporary file',
    })
    .input(
      v.object({
        fileId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('ID of the file to be converted'),
        ),
        targetMimeType: v.pipe(
          v.string(),
          v.description('The MIME type to which you want to convert the file'),
        ),
        destination: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'The target path of the converted file. Written to a temporary file if left empty',
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            path: v.string(),
            fileId: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        }),
      }),
    ),
  postOcsV2PhpAppsFilesApiV1Opened: oc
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
      v.object({
        fileId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('ID of the opened file or folder'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
}
