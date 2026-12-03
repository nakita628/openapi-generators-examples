import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          q: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(GroupSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        user_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        user_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPermissions: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          enabled: v.string(),
          object_types: v.string(),
          description: v.string(),
          q: v.string(),
          user_id: v.string(),
          user: v.string(),
          group_id: v.string(),
          group: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          object_types__n: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          user_id__n: v.string(),
          user__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ObjectPermissionSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ObjectPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersPermissionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        actions: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30))),
          v.description('The list of actions granted by this permission'),
        ),
        constraints: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Queryset filter matching the applicable objects of the selected type(s)',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        enabled: v.optional(v.boolean()),
        groups: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        object_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        users: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersPermissionsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersPermissionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        actions: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30))),
          v.description('The list of actions granted by this permission'),
        ),
        constraints: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Queryset filter matching the applicable objects of the selected type(s)',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        enabled: v.optional(v.boolean()),
        groups: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        object_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        users: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(ObjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTokens: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          key: v.string(),
          write_enabled: v.string(),
          description: v.string(),
          q: v.string(),
          user_id: v.string(),
          user: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          expires: v.string(),
          expires__gte: v.string(),
          expires__lte: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          key__n: v.string(),
          key__ic: v.string(),
          key__nic: v.string(),
          key__iew: v.string(),
          key__niew: v.string(),
          key__isw: v.string(),
          key__nisw: v.string(),
          key__ie: v.string(),
          key__nie: v.string(),
          key__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          user_id__n: v.string(),
          user__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(TokenSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTokensId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        allowed_ips: v.optional(v.array(IPNetworkSchema), []),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        expires: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        key: v.optional(v.pipe(v.string(), v.codePoints(40))),
        last_used: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        user: v.pipe(v.number(), v.integer()),
        write_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Permit create/update/delete operations using this key'),
          ),
        ),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTokensId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersTokensId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        allowed_ips: v.optional(v.array(IPNetworkSchema), []),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        expires: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        key: v.optional(v.pipe(v.string(), v.codePoints(40))),
        last_used: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        user: v.pipe(v.number(), v.integer()),
        write_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Permit create/update/delete operations using this key'),
          ),
        ),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsers: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          username: v.string(),
          first_name: v.string(),
          last_name: v.string(),
          email: v.string(),
          is_staff: v.string(),
          is_active: v.string(),
          q: v.string(),
          group_id: v.string(),
          group: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          username__n: v.string(),
          username__ic: v.string(),
          username__nic: v.string(),
          username__iew: v.string(),
          username__niew: v.string(),
          username__isw: v.string(),
          username__nisw: v.string(),
          username__ie: v.string(),
          username__nie: v.string(),
          username__empty: v.string(),
          first_name__n: v.string(),
          first_name__ic: v.string(),
          first_name__nic: v.string(),
          first_name__iew: v.string(),
          first_name__niew: v.string(),
          first_name__isw: v.string(),
          first_name__nisw: v.string(),
          first_name__ie: v.string(),
          first_name__nie: v.string(),
          first_name__empty: v.string(),
          last_name__n: v.string(),
          last_name__ic: v.string(),
          last_name__nic: v.string(),
          last_name__iew: v.string(),
          last_name__niew: v.string(),
          last_name__isw: v.string(),
          last_name__nisw: v.string(),
          last_name__ie: v.string(),
          last_name__nie: v.string(),
          last_name__empty: v.string(),
          email__n: v.string(),
          email__ic: v.string(),
          email__nic: v.string(),
          email__iew: v.string(),
          email__niew: v.string(),
          email__isw: v.string(),
          email__nisw: v.string(),
          email__ie: v.string(),
          email__nie: v.string(),
          email__empty: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(UserSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        date_joined: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
        groups: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
                  ),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
            ),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
            ),
          ),
        ),
        is_staff: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Designates whether the user can log into this admin site.'),
          ),
        ),
        last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
        password: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        username: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
          v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        date_joined: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
        groups: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
                  ),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
            ),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
            ),
          ),
        ),
        is_staff: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Designates whether the user can log into this admin site.'),
          ),
        ),
        last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
        password: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        username: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
          v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
