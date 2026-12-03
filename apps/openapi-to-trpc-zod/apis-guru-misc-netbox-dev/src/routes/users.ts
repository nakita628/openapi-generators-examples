import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GroupSchema,
  IPNetworkSchema,
  ObjectPermissionSchema,
  TokenSchema,
  UserSchema,
  WritableObjectPermissionSchema,
  WritableTokenSchema,
  WritableUserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersConfig: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersGroups: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        q: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(GroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersGroups: t.procedure
    .input(GroupSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersGroups: t.procedure
    .input(GroupSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersGroups: t.procedure
    .input(GroupSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersGroupsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(150),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersGroupsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(150),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPermissions: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        object_types: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        object_types__n: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(ObjectPermissionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersPermissions: t.procedure
    .input(WritableObjectPermissionSchema)
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPermissions: t.procedure
    .input(WritableObjectPermissionSchema)
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersPermissions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersPermissions: t.procedure
    .input(WritableObjectPermissionSchema)
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPermissionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ObjectPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersPermissionsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        actions: z
          .array(z.string().min(1).max(30))
          .meta({ description: 'The list of actions granted by this permission' }),
        constraints: z
          .object({})
          .nullable()
          .meta({
            description: 'Queryset filter matching the applicable objects of the selected type(s)',
          })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        groups: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        name: z.string().min(1).max(100),
        object_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        users: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersPermissionsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersPermissionsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        actions: z
          .array(z.string().min(1).max(30))
          .meta({ description: 'The list of actions granted by this permission' }),
        constraints: z
          .object({})
          .nullable()
          .meta({
            description: 'Queryset filter matching the applicable objects of the selected type(s)',
          })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        groups: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        name: z.string().min(1).max(100),
        object_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        users: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokens: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        key: z.string().exactOptional(),
        write_enabled: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        expires: z.string().exactOptional(),
        expires__gte: z.string().exactOptional(),
        expires__lte: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        key__n: z.string().exactOptional(),
        key__ic: z.string().exactOptional(),
        key__nic: z.string().exactOptional(),
        key__iew: z.string().exactOptional(),
        key__niew: z.string().exactOptional(),
        key__isw: z.string().exactOptional(),
        key__nisw: z.string().exactOptional(),
        key__ie: z.string().exactOptional(),
        key__nie: z.string().exactOptional(),
        key__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(TokenSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTokens: t.procedure
    .input(WritableTokenSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokens: t.procedure
    .input(WritableTokenSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokens: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersTokens: t.procedure
    .input(WritableTokenSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTokensProvision: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTokensId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTokensId: t.procedure
    .input(
      z.object({
        id: z.int(),
        allowed_ips: z.array(IPNetworkSchema).default([]).exactOptional(),
        created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        key: z.string().length(40).exactOptional(),
        last_used: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.int(),
        write_enabled: z
          .boolean()
          .meta({ description: 'Permit create/update/delete operations using this key' })
          .exactOptional(),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersTokensId: t.procedure
    .input(
      z.object({
        id: z.int(),
        allowed_ips: z.array(IPNetworkSchema).default([]).exactOptional(),
        created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        key: z.string().length(40).exactOptional(),
        last_used: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.int(),
        write_enabled: z
          .boolean()
          .meta({ description: 'Permit create/update/delete operations using this key' })
          .exactOptional(),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsers: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        is_staff: z.string().exactOptional(),
        is_active: z.string().exactOptional(),
        q: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        username__n: z.string().exactOptional(),
        username__ic: z.string().exactOptional(),
        username__nic: z.string().exactOptional(),
        username__iew: z.string().exactOptional(),
        username__niew: z.string().exactOptional(),
        username__isw: z.string().exactOptional(),
        username__nisw: z.string().exactOptional(),
        username__ie: z.string().exactOptional(),
        username__nie: z.string().exactOptional(),
        username__empty: z.string().exactOptional(),
        first_name__n: z.string().exactOptional(),
        first_name__ic: z.string().exactOptional(),
        first_name__nic: z.string().exactOptional(),
        first_name__iew: z.string().exactOptional(),
        first_name__niew: z.string().exactOptional(),
        first_name__isw: z.string().exactOptional(),
        first_name__nisw: z.string().exactOptional(),
        first_name__ie: z.string().exactOptional(),
        first_name__nie: z.string().exactOptional(),
        first_name__empty: z.string().exactOptional(),
        last_name__n: z.string().exactOptional(),
        last_name__ic: z.string().exactOptional(),
        last_name__nic: z.string().exactOptional(),
        last_name__iew: z.string().exactOptional(),
        last_name__niew: z.string().exactOptional(),
        last_name__isw: z.string().exactOptional(),
        last_name__nisw: z.string().exactOptional(),
        last_name__ie: z.string().exactOptional(),
        last_name__nie: z.string().exactOptional(),
        last_name__empty: z.string().exactOptional(),
        email__n: z.string().exactOptional(),
        email__ic: z.string().exactOptional(),
        email__nic: z.string().exactOptional(),
        email__iew: z.string().exactOptional(),
        email__niew: z.string().exactOptional(),
        email__isw: z.string().exactOptional(),
        email__nisw: z.string().exactOptional(),
        email__ie: z.string().exactOptional(),
        email__nie: z.string().exactOptional(),
        email__empty: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(UserSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsers: t.procedure
    .input(WritableUserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUsers: t.procedure
    .input(WritableUserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsers: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUsers: t.procedure
    .input(WritableUserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        date_joined: z.iso.datetime({ offset: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        email: z.email().max(254).exactOptional(),
        first_name: z.string().max(150).exactOptional(),
        groups: z
          .array(
            z
              .int()
              .meta({
                description:
                  'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
              }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description:
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          })
          .exactOptional(),
        is_staff: z
          .boolean()
          .meta({ description: 'Designates whether the user can log into this admin site.' })
          .exactOptional(),
        last_name: z.string().max(150).exactOptional(),
        password: z.string().min(1).max(128),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        username: z
          .string()
          .regex(/^[\w.@+-]+$/)
          .min(1)
          .max(150)
          .meta({
            description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
          }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsersId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUsersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        date_joined: z.iso.datetime({ offset: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        email: z.email().max(254).exactOptional(),
        first_name: z.string().max(150).exactOptional(),
        groups: z
          .array(
            z
              .int()
              .meta({
                description:
                  'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
              }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description:
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          })
          .exactOptional(),
        is_staff: z
          .boolean()
          .meta({ description: 'Designates whether the user can log into this admin site.' })
          .exactOptional(),
        last_name: z.string().max(150).exactOptional(),
        password: z.string().min(1).max(128),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        username: z
          .string()
          .regex(/^[\w.@+-]+$/)
          .min(1)
          .max(150)
          .meta({
            description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
          }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
