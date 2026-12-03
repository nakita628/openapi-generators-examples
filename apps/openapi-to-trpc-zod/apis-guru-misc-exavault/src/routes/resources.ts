import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  PreviewFileResponseSchema,
  ResourceCollectionResponseSchema,
  ResourceCopyMoveSchema,
  ResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResources: t.procedure
    .input(z.object({ resource: z.string(), include: z.string().exactOptional() }))
    .output(ResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResources: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({ description: 'Name of the folder to create. Required if **path** is not used' })
          .exactOptional(),
        parentResource: z
          .string()
          .meta({
            description:
              'Resource identifier where to create a folder. Required if **path** is not used',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: "Fully-qualified path to the new folder including folder's name" })
          .exactOptional(),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResources: t.procedure
    .input(
      z.object({
        resources: z
          .array(z.string())
          .meta({ description: 'Resource identifiers of items to delete.' }),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesCompress: t.procedure
    .input(
      z.object({
        archiveName: z
          .string()
          .meta({
            description:
              'Name of the zip archive to create. If left blank, current date will be used.',
          })
          .exactOptional(),
        parentResource: z
          .string()
          .meta({
            description: 'Resource identifier of the folder where zip archive should be created.',
          })
          .exactOptional(),
        resources: z
          .array(z.string())
          .meta({
            description: 'Resource identifiers for file(s)/folder(s) to include in new zip file',
          }),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesCopy: t.procedure
    .input(
      z.object({
        parentResource: z
          .string()
          .meta({ description: 'Resource identifier for folder where items will be copied to.' }),
        resources: z
          .array(z.string())
          .meta({ description: 'Resource identifier(s) of items to be copied to a new location' }),
      }),
    )
    .output(ResourceCopyMoveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesDownload: t.procedure
    .input(
      z.object({
        'resources[]': z.array(z.string()),
        downloadArchiveName: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesExtract: t.procedure
    .input(
      z.object({
        parentResource: z
          .string()
          .meta({ description: 'Resource identifier for folder files should be extracted to.' }),
        resource: z
          .string()
          .meta({ description: 'Resource identifier of zip archive to be extracted.' }),
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesList: t.procedure
    .input(
      z.object({
        resource: z.string(),
        sort: z
          .string()
          .meta({ examples: ['name'] })
          .exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().exactOptional(),
        type: z.string().exactOptional(),
        name: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesListId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort: z
          .string()
          .meta({ examples: ['name'] })
          .exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().exactOptional(),
        type: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesMove: t.procedure
    .input(
      z.object({
        parentResource: z
          .string()
          .meta({
            description: 'Resource identifier of folder to move files/folders to.',
            examples: ['/copyhere'],
          }),
        resources: z
          .array(z.string())
          .meta({
            description: 'Array containing file/folder paths to move.',
            examples: [['/testone.jpg', '/folder']],
          }),
      }),
    )
    .output(ResourceCopyMoveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesPreview: t.procedure
    .input(
      z.object({
        resource: z.string(),
        size: z.enum(['small', 'medium', 'large']),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        page: z.int32().default(0).exactOptional(),
      }),
    )
    .output(PreviewFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesUpload: t.procedure
    .input(
      z.object({
        path: z.string(),
        fileSize: z.int(),
        resume: z.boolean().default(true).exactOptional(),
        allowOverwrite: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include: z.string().exactOptional(),
      }),
    )
    .output(ResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z
          .string()
          .meta({
            description: 'The new name for the resource (file or folder).',
            examples: ['my-renamed-file.txt'],
          })
          .exactOptional(),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
