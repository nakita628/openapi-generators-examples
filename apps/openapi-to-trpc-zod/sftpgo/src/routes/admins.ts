import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(AdminSchema))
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
    .input(z.object({ username: z.string() }))
    .output(AdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminsUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        id: z.int32().min(1).exactOptional(),
        status: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'optional description, for example the admin full name' })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'Admin password. For security reasons this field is omitted when you search/get admins',
          })
          .exactOptional(),
        email: z.email().exactOptional(),
        permissions: z.array(AdminPermissionsSchema).exactOptional(),
        filters: AdminFiltersSchema.exactOptional(),
        additional_info: z.string().meta({ description: 'Free form text field' }).exactOptional(),
        groups: z
          .array(AdminGroupMappingSchema)
          .meta({
            description:
              'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
          })
          .exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
          })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in milliseconds' })
          .exactOptional(),
        last_login: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
          })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
          })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminsUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminsUsername2faDisable: t.procedure
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminsUsernameForgotPassword: t.procedure
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminsUsernameResetPassword: t.procedure
    .input(
      z.object({
        username: z.string(),
        code: z.string().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
