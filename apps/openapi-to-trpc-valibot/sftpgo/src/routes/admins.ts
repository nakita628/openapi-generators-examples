import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdminFiltersSchema,
  AdminGroupMappingSchema,
  AdminPermissionsSchema,
  AdminSchema,
  ApiResponseSchema,
} from '../components'

const t = initTRPC.create()

export const adminsRouter = t.router({
  getAdmins: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    )
    .output(v.array(AdminSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdmins: t.procedure
    .input(AdminSchema)
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(AdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminsUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        id: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('optional description, for example the admin full name'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Admin password. For security reasons this field is omitted when you search/get admins',
            ),
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.email())),
        permissions: v.optional(v.array(AdminPermissionsSchema)),
        filters: v.optional(AdminFiltersSchema),
        additional_info: v.optional(v.pipe(v.string(), v.description('Free form text field'))),
        groups: v.optional(
          v.pipe(
            v.array(AdminGroupMappingSchema),
            v.description(
              'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
            ),
          ),
        ),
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
            v.description(
              'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
            ),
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
        last_login: v.optional(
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
            v.description(
              'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
            ),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
            ),
          ),
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminsUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminsUsername2faDisable: t.procedure
    .input(v.object({ username: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminsUsernameForgotPassword: t.procedure
    .input(v.object({ username: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminsUsernameResetPassword: t.procedure
    .input(
      v.object({
        username: v.string(),
        code: v.optional(v.string()),
        password: v.optional(v.string()),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
