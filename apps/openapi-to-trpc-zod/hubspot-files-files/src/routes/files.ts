import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionResponseFileSchema,
  CollectionResponseFolderSchema,
  FileActionResponseSchema,
  FileSchema,
  FileStatSchema,
  FolderInputSchema,
  FolderSchema,
  ImportFromUrlInputSchema,
  ImportFromUrlTaskLocatorSchema,
  SignedUrlSchema,
} from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  postFiles202609Files: t.procedure.output(FileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFiles202609FilesImportFromUrlAsync: t.procedure
    .input(ImportFromUrlInputSchema)
    .output(ImportFromUrlTaskLocatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatus: t.procedure
    .input(z.object({ taskId: z.string().meta({ examples: [null] }) }))
    .output(FileActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiles202609FilesSearch: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        allowsAnonymousAccess: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        encoding: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        expiresAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        expiresAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        extension: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        fileMd5: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        height: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        heightGte: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        heightLte: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        idGte: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        idLte: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        isUsableInContent: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        parentFolderIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        path: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        sizeGte: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        sizeLte: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        width: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        widthGte: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        widthLte: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiles202609FilesStatPath: t.procedure
    .input(
      z.object({
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(FileStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiles202609FilesFileId: t.procedure
    .input(
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFiles202609FilesFileId: t.procedure
    .input(
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFiles202609FilesFileId: t.procedure
    .input(
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFiles202609FilesFileId: t.procedure
    .input(
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        access: z
          .enum([
            'HIDDEN_INDEXABLE',
            'HIDDEN_NOT_INDEXABLE',
            'HIDDEN_PRIVATE',
            'HIDDEN_SENSITIVE',
            'PRIVATE',
            'PUBLIC_INDEXABLE',
            'PUBLIC_NOT_INDEXABLE',
            'SENSITIVE',
          ])
          .meta({
            description:
              "The access level to update the file to. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
            examples: [null],
          })
          .exactOptional(),
        clearExpires: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether to clear the expires TTL on the file.',
            examples: [null],
          }),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time when the file will expire, represented in ISO 8601 format.',
            examples: [null],
          })
          .exactOptional(),
        isUsableInContent: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the file can be used in content.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'New Name to rename the file to.', examples: [null] })
          .exactOptional(),
        parentFolderId: z
          .string()
          .meta({
            description:
              'The ID of the parent folder where the file should be moved. This cannot be set in tandem with parentFolderPath.',
            examples: [null],
          })
          .exactOptional(),
        parentFolderPath: z
          .string()
          .meta({
            description:
              'The new parentFolder path to move the file to. This cannot be set in tandem with parentFolderId.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiles202609FilesFileIdDownload: t.procedure
    .input(
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFiles202609FilesFileIdGdprDelete: t.procedure
    .input(
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiles202609FilesFileIdSignedUrl: t.procedure
    .input(
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        expirationSeconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        size: z
          .enum(['icon', 'medium', 'preview', 'thumb'])
          .meta({ examples: [null] })
          .exactOptional(),
        upscale: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(SignedUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles202609Folders: t.procedure
    .input(FolderInputSchema)
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiles202609FoldersSearch: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        idGte: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        idLte: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        parentFolderIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        path: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiles202609FoldersFolderId: t.procedure
    .input(
      z.object({
        folderId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFiles202609FoldersFolderId: t.procedure
    .input(
      z.object({
        folderId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFiles202609FoldersFolderId: t.procedure
    .input(
      z.object({
        folderId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        name: z
          .string()
          .meta({ description: 'The new name for the folder.', examples: [null] })
          .exactOptional(),
        parentFolderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The ID of the parent folder to which this folder will be moved. ',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiles202609FoldersFolderPath: t.procedure
    .input(
      z.object({
        folderPath: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFiles202609FoldersFolderPath: t.procedure
    .input(
      z.object({
        folderPath: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
