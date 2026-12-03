import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AppSchema,
  FileListSchema,
  PatchedSettingsRequestSchema,
  SettingsRequestSchema,
  SettingsSchema,
  SystemInfoSchema,
  UsageEnumSchema,
  UsedBySchema,
  VersionHistorySchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminApps: t.procedure.output(z.array(AppSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminFile: t.procedure
    .input(
      z.object({
        manageable_only: z.boolean().default(false).exactOptional(),
        search: z.string().exactOptional(),
        usage: UsageEnumSchema.default('media').exactOptional(),
      }),
    )
    .output(z.array(FileListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminFile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminFile: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        usage: UsageEnumSchema.default('media').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminFileUsedBy: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminModels: t.procedure
    .input(z.object({ filter_has_attributes: z.boolean().nullable().exactOptional() }))
    .output(z.array(AppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSettings: t.procedure.output(SettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminSettings: t.procedure
    .input(SettingsRequestSchema)
    .output(SettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminSettings: t.procedure
    .input(PatchedSettingsRequestSchema)
    .output(SettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSystem: t.procedure.output(SystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminSystem: t.procedure.output(SystemInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminVersion: t.procedure.output(VersionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminVersionHistory: t.procedure
    .input(
      z.object({
        build: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        version: z.string().exactOptional(),
      }),
    )
    .output(z.array(VersionHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminVersionHistoryId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(VersionHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
