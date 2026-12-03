import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  ActivitySchema,
  GPGKeySchema,
  OrganizationPermissionsSchema,
  OrganizationSchema,
  ProjectSchema,
  PublicKeySchema,
  RepositorySchema,
  UserHeatmapDataSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersSearch: t.procedure
    .input(
      v.partial(
        v.object({
          q: v.string(),
          uid: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(UserSchema), ok: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameActivitiesFeeds: t.procedure
    .input(
      v.object({
        username: v.string(),
        'only-performed-by': v.optional(v.boolean()),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFollowers: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFollowing: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFollowingTarget: t.procedure
    .input(v.object({ username: v.string(), target: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameGpgKeys: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(GPGKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameHeatmap: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.array(UserHeatmapDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameKeys: t.procedure
    .input(
      v.object({
        username: v.string(),
        fingerprint: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(PublicKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameOrgs: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameOrgsOrgPermissions: t.procedure
    .input(v.object({ username: v.string(), org: v.string() }))
    .output(OrganizationPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameProjects: t.procedure
    .input(
      v.object({
        username: v.string(),
        state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameRepos: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameStarred: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameSubscriptions: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameTokens: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(AccessTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUsernameTokens: t.procedure
    .input(
      v.object({
        username: v.string(),
        name: v.string(),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.metadata({
              examples: [
                [
                  'all',
                  'read:activitypub',
                  'write:commitstatus',
                  'read:issue',
                  'write:misc',
                  'read:notification',
                  'read:organization',
                  'read:package',
                  'read:repository',
                  'read:user',
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsernameTokensToken: t.procedure
    .input(v.object({ username: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
