import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiResponseSchema,
  GroupSchema,
  GroupUserSettingsSchema,
  VirtualFolderSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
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
    .output(z.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(
      z.object({
        confidential_data: z.int().exactOptional(),
        id: z.int32().min(1).exactOptional(),
        name: z.string().meta({ description: 'name is unique' }).exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'creation time as unix timestamp in milliseconds' })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in milliseconds' })
          .exactOptional(),
        user_settings: GroupUserSettingsSchema.exactOptional(),
        virtual_folders: z
          .array(VirtualFolderSchema)
          .meta({ description: 'mapping between virtual SFTPGo paths and folders' })
          .exactOptional(),
        users: z
          .array(z.string())
          .meta({ description: 'list of usernames associated with this group' })
          .exactOptional(),
        admins: z
          .array(z.string())
          .meta({ description: 'list of admins usernames associated with this group' })
          .exactOptional(),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsName: t.procedure
    .input(z.object({ name: z.string(), confidential_data: z.int().exactOptional() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        id: z.int32().min(1).exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'creation time as unix timestamp in milliseconds' })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in milliseconds' })
          .exactOptional(),
        user_settings: GroupUserSettingsSchema.exactOptional(),
        virtual_folders: z
          .array(VirtualFolderSchema)
          .meta({ description: 'mapping between virtual SFTPGo paths and folders' })
          .exactOptional(),
        users: z
          .array(z.string())
          .meta({ description: 'list of usernames associated with this group' })
          .exactOptional(),
        admins: z
          .array(z.string())
          .meta({ description: 'list of admins usernames associated with this group' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
