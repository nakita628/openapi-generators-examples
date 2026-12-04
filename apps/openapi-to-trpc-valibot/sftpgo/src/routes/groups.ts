import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    )
    .output(v.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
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
          name: v.pipe(v.string(), v.description('name is unique')),
          description: v.pipe(v.string(), v.description('optional description')),
          created_at: v.pipe(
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
            v.description('creation time as unix timestamp in milliseconds'),
          ),
          updated_at: v.pipe(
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
            v.description('last update time as unix timestamp in milliseconds'),
          ),
          user_settings: GroupUserSettingsSchema,
          virtual_folders: v.pipe(
            v.array(VirtualFolderSchema),
            v.description('mapping between virtual SFTPGo paths and folders'),
          ),
          users: v.pipe(
            v.array(v.string()),
            v.description('list of usernames associated with this group'),
          ),
          admins: v.pipe(
            v.array(v.string()),
            v.description('list of admins usernames associated with this group'),
          ),
        }),
      ),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        confidential_data: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsName: t.procedure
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
        description: v.optional(v.pipe(v.string(), v.description('optional description'))),
        created_at: v.optional(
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
            v.description('creation time as unix timestamp in milliseconds'),
          ),
        ),
        updated_at: v.optional(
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
            v.description('last update time as unix timestamp in milliseconds'),
          ),
        ),
        user_settings: v.optional(GroupUserSettingsSchema),
        virtual_folders: v.optional(
          v.pipe(
            v.array(VirtualFolderSchema),
            v.description('mapping between virtual SFTPGo paths and folders'),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('list of usernames associated with this group'),
          ),
        ),
        admins: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('list of admins usernames associated with this group'),
          ),
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
