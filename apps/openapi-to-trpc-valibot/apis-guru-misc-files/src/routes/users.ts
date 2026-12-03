import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiKeyEntitySchema,
  GroupUserEntitySchema,
  PermissionEntitySchema,
  PublicKeyEntitySchema,
  UserCipherUseEntitySchema,
  UserEntitySchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          filter: v.object({}),
          filter_gt: v.object({}),
          filter_gteq: v.object({}),
          filter_like: v.object({}),
          filter_lt: v.object({}),
          filter_lteq: v.object({}),
          ids: v.string(),
          'q[username]': v.string(),
          'q[email]': v.string(),
          'q[notes]': v.string(),
          'q[admin]': v.string(),
          'q[allowed_ips]': v.string(),
          'q[password_validity_days]': v.string(),
          'q[ssl_required]': v.string(),
          search: v.string(),
        }),
      ),
    )
    .output(v.array(UserEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure.output(UserEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(UserEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(UserEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersId2faReset: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdResendWelcomeEmail: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUnlock: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdApiKeys: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(ApiKeyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdApiKeys: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ApiKeyEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCipherUses: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(UserCipherUseEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroups: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        group_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(GroupUserEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPermissions: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        path: v.optional(v.string()),
        group_id: v.optional(v.string()),
        user_id: v.string(),
        include_groups: v.optional(v.boolean()),
      }),
    )
    .output(v.array(PermissionEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPublicKeys: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(PublicKeyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPublicKeys: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(PublicKeyEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
