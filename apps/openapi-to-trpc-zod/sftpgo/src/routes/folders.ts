import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseSchema, BaseVirtualFolderSchema, FilesystemConfigSchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(
      z.object({
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(BaseVirtualFolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(
      z.object({
        confidential_data: z.int().exactOptional(),
        id: z.int32().min(1).exactOptional(),
        name: z
          .string()
          .meta({ description: 'unique name for this virtual folder' })
          .exactOptional(),
        mapped_path: z
          .string()
          .meta({ description: 'absolute filesystem path to use as virtual folder' })
          .exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        used_quota_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        used_quota_files: z.int32().exactOptional(),
        last_quota_update: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Last quota update as unix timestamp in milliseconds' })
          .exactOptional(),
        users: z
          .array(z.string())
          .meta({ description: 'list of usernames associated with this virtual folder' })
          .exactOptional(),
        filesystem: FilesystemConfigSchema.exactOptional(),
      }),
    )
    .output(BaseVirtualFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersName: t.procedure
    .input(z.object({ name: z.string(), confidential_data: z.int().exactOptional() }))
    .output(BaseVirtualFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        id: z.int32().min(1).exactOptional(),
        mapped_path: z
          .string()
          .meta({ description: 'absolute filesystem path to use as virtual folder' })
          .exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        used_quota_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        used_quota_files: z.int32().exactOptional(),
        last_quota_update: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Last quota update as unix timestamp in milliseconds' })
          .exactOptional(),
        users: z
          .array(z.string())
          .meta({ description: 'list of usernames associated with this virtual folder' })
          .exactOptional(),
        filesystem: FilesystemConfigSchema.exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
