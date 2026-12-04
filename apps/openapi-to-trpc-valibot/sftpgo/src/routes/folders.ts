import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiResponseSchema, BaseVirtualFolderSchema, FilesystemConfigSchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    )
    .output(v.array(BaseVirtualFolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(
      v.partial(
        v.object({
          confidential_data: v.pipe(v.number(), v.integer()),
          id: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          name: v.pipe(v.string(), v.description('unique name for this virtual folder')),
          mapped_path: v.pipe(
            v.string(),
            v.description('absolute filesystem path to use as virtual folder'),
          ),
          description: v.pipe(v.string(), v.description('optional description')),
          used_quota_size: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          used_quota_files: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          last_quota_update: v.pipe(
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
            v.description('Last quota update as unix timestamp in milliseconds'),
          ),
          users: v.pipe(
            v.array(v.string()),
            v.description('list of usernames associated with this virtual folder'),
          ),
          filesystem: FilesystemConfigSchema,
        }),
      ),
    )
    .output(BaseVirtualFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        confidential_data: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(BaseVirtualFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        mapped_path: v.optional(
          v.pipe(v.string(), v.description('absolute filesystem path to use as virtual folder')),
        ),
        description: v.optional(v.pipe(v.string(), v.description('optional description'))),
        used_quota_size: v.optional(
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
        used_quota_files: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        last_quota_update: v.optional(
          v.pipe(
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
            v.description('Last quota update as unix timestamp in milliseconds'),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('list of usernames associated with this virtual folder'),
          ),
        ),
        filesystem: v.optional(FilesystemConfigSchema),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
