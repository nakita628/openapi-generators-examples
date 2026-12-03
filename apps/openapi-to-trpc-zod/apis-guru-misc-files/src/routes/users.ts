import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        ids: z.string().exactOptional(),
        'q[username]': z.string().exactOptional(),
        'q[email]': z.string().exactOptional(),
        'q[notes]': z.string().exactOptional(),
        'q[admin]': z.string().exactOptional(),
        'q[allowed_ips]': z.string().exactOptional(),
        'q[password_validity_days]': z.string().exactOptional(),
        'q[ssl_required]': z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.array(UserEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure.output(UserEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(UserEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(UserEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersId2faReset: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersIdResendWelcomeEmail: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersIdUnlock: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserIdApiKeys: t.procedure
    .input(
      z.object({
        user_id: z.int32(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
      }),
    )
    .output(z.array(ApiKeyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdApiKeys: t.procedure
    .input(z.object({ user_id: z.int32() }))
    .output(ApiKeyEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCipherUses: t.procedure
    .input(
      z.object({
        user_id: z.int32(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(UserCipherUseEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroups: t.procedure
    .input(
      z.object({
        user_id: z.int32(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        group_id: z.int32().exactOptional(),
      }),
    )
    .output(z.array(GroupUserEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPermissions: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        path: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        user_id: z.string(),
        include_groups: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(PermissionEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPublicKeys: t.procedure
    .input(
      z.object({
        user_id: z.int32(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(PublicKeyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPublicKeys: t.procedure
    .input(z.object({ user_id: z.int32() }))
    .output(PublicKeyEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
