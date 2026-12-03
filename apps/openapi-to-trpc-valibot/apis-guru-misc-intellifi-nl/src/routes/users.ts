import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IdReadOnlySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        populate: v.optional(v.string()),
        results_only: v.optional(v.boolean(), false),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(v.number()),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        email: v.optional(v.string()),
        first_name: v.optional(v.string()),
        last_name: v.optional(v.string()),
        is_admin: v.optional(v.boolean()),
        is_locked: v.optional(v.boolean()),
      }),
    )
    .output(
      v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(UserSchema) }))]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Email address'),
            v.metadata({ examples: ['user@intellifi.nl'] }),
          ),
        ),
        first_name: v.optional(
          v.pipe(v.string(), v.description('First name'), v.metadata({ examples: ['Foo'] })),
        ),
        is_admin: v.optional(
          v.pipe(v.boolean(), v.description('Whether or not this is an administrator.')),
        ),
        is_locked: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Whether or not this user is locked and can't change the password."),
          ),
        ),
        last_name: v.optional(
          v.pipe(v.string(), v.description('Last name'), v.metadata({ examples: ['Bar'] })),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description('Password of the user'),
            v.metadata({ examples: ['password1'], writeOnly: true }),
          ),
        ),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeCreatedSchema),
        url: v.optional(UrlSchema),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
