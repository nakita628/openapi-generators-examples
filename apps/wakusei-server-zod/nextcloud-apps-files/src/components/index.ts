import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  files: z.object({
    windows_compatible_filenames: z.boolean(),
    bigfilechunking: z.boolean(),
    chunked_upload: z.object({
      max_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      max_parallel_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
    file_conversions: z.array(
      z.object({
        from: z.string(),
        to: z.string(),
        extension: z.string(),
        displayName: z.string(),
      }),
    ),
    directEditing: z.object({ url: z.string(), etag: z.string(), supportsFileId: z.boolean() }),
  }),
})

export type CapabilitiesSchema = z.infer<typeof CapabilitiesSchema>

export const FolderTreeSchema = z.array(
  z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    basename: z.string(),
    displayName: z.string().exactOptional(),
    children: z.array(z.object({})),
  }),
)

export type FolderTreeSchema = z.infer<typeof FolderTreeSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMetaSchema = z.infer<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = z.object({
  files: z.object({
    $comment: z.string().nullable(),
    blacklisted_files: z.array(z.object({})),
    forbidden_filenames: z.array(z.string()),
    forbidden_filename_basenames: z.array(z.string()),
    forbidden_filename_characters: z.array(z.string()),
    forbidden_filename_extensions: z.array(z.string()),
  }),
})

export type PublicCapabilitiesSchema = z.infer<typeof PublicCapabilitiesSchema>

export const TemplateFieldSchema = z.object({
  index: z.string(),
  type: z.string(),
  alias: z.string().nullable(),
  tag: z.string().nullable(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable(),
  content: z.string().exactOptional(),
  checked: z.boolean().exactOptional(),
})

export type TemplateFieldSchema = z.infer<typeof TemplateFieldSchema>

export const TemplateSchema = z.object({
  templateType: z.string(),
  templateId: z.string(),
  basename: z.string(),
  etag: z.string(),
  fileid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  filename: z.string(),
  lastmod: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  mime: z.string(),
  size: z.union([
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    z.number(),
  ]),
  type: z.string(),
  hasPreview: z.boolean(),
  previewUrl: z.string().nullable(),
  fields: z.array(TemplateFieldSchema),
})

export type TemplateSchema = z.infer<typeof TemplateSchema>

export const TemplateFileSchema = z.object({
  basename: z.string(),
  etag: z.string(),
  fileid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  filename: z.string().nullable(),
  lastmod: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  mime: z.string(),
  size: z.union([
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    z.number(),
  ]),
  type: z.string(),
  hasPreview: z.boolean(),
  permissions: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type TemplateFileSchema = z.infer<typeof TemplateFileSchema>

export const TemplateFileCreatorSchema = z.object({
  app: z.string(),
  label: z.string(),
  extension: z.string(),
  iconClass: z.string().nullable(),
  iconSvgInline: z.string().nullable(),
  mimetypes: z.array(z.string()),
  ratio: z.number().nullable(),
  actionLabel: z.string(),
})

export type TemplateFileCreatorSchema = z.infer<typeof TemplateFileCreatorSchema>

export const TemplateFileCreatorWithTemplatesSchema = z.intersection(
  TemplateFileCreatorSchema,
  z.object({ templates: z.array(TemplateSchema) }),
)

export type TemplateFileCreatorWithTemplatesSchema = z.infer<
  typeof TemplateFileCreatorWithTemplatesSchema
>
