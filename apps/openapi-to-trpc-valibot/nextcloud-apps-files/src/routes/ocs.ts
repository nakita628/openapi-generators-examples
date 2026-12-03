import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FolderTreeSchema,
  OCSMetaSchema,
  TemplateFieldSchema,
  TemplateFileCreatorSchema,
  TemplateFileCreatorWithTemplatesSchema,
  TemplateFileSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFilesApiV1DirectEditing: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1DirectEditingOpen: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1DirectEditingCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1Templates: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.array(TemplateFileCreatorWithTemplatesSchema),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileId: t.procedure
    .input(
      v.object({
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
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), TemplateFieldSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TemplatesCreate: t.procedure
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
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TemplateFileSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TemplatesPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Transferownership: t.procedure
    .input(
      v.object({
        recipient: v.pipe(v.string(), v.description('Username of the recipient')),
        path: v.pipe(v.string(), v.description('Path of the file')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TransferownershipId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesApiV1TransferownershipId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Openlocaleditor: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1OpenlocaleditorToken: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1FolderTree: t.procedure
    .input(
      v.object({
        path: v.optional(v.string(), '/'),
        depth: v.optional(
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
          1n,
        ),
        withParents: v.optional(v.boolean(), false),
      }),
    )
    .output(FolderTreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Convert: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Opened: t.procedure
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
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
