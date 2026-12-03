import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1DirectEditingOpen: t.procedure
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
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1DirectEditingCreate: t.procedure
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
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1Templates: t.procedure
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.array(TemplateFileCreatorWithTemplatesSchema),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileId: t.procedure
    .input(
      z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), TemplateFieldSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TemplatesCreate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TemplatesPath: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Transferownership: t.procedure
    .input(
      z.object({
        recipient: z.string().meta({ description: 'Username of the recipient' }),
        path: z.string().meta({ description: 'Path of the file' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TransferownershipId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesApiV1TransferownershipId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Openlocaleditor: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1OpenlocaleditorToken: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1FolderTree: t.procedure
    .input(
      z.object({
        path: z.string().default('/').exactOptional(),
        depth: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        withParents: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(FolderTreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Convert: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Opened: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
