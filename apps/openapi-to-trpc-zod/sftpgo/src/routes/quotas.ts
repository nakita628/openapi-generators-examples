import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseSchema, FolderQuotaScanSchema, QuotaScanSchema } from '../components'

const t = initTRPC.create()

export const quotasRouter = t.router({
  getQuotasUsersScans: t.procedure.output(z.array(QuotaScanSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuotasUsersUsernameScan: t.procedure
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotasUsersUsernameUsage: t.procedure
    .input(
      z.object({
        username: z.string(),
        mode: z
          .enum(['add', 'reset'])
          .meta({
            description:
              'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          })
          .exactOptional(),
        used_quota_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        used_quota_files: z.int32().exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotasUsersUsernameTransferUsage: t.procedure
    .input(
      z.object({
        username: z.string(),
        mode: z
          .enum(['add', 'reset'])
          .meta({
            description:
              'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          })
          .exactOptional(),
        used_upload_data_transfer: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The value must be specified as bytes' })
          .exactOptional(),
        used_download_data_transfer: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The value must be specified as bytes' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotasFoldersScans: t.procedure.output(z.array(FolderQuotaScanSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuotasFoldersNameScan: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotasFoldersNameUsage: t.procedure
    .input(
      z.object({
        name: z.string(),
        mode: z
          .enum(['add', 'reset'])
          .meta({
            description:
              'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          })
          .exactOptional(),
        used_quota_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        used_quota_files: z.int32().exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
