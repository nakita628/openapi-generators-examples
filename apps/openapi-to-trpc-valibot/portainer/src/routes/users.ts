import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PortainerAPIKeySchema,
  PortainerHelmUserRepositorySchema,
  PortainerTeamMembershipSchema,
  PortainerUserSchema,
  UsersAccessTokenResponseSchema,
  UsersAdminInitPayloadSchema,
  UsersEffectiveAccessEntrySchema,
  UsersHelmUserRepositoryResponseSchema,
  UsersThemePayloadSchema,
  UsersUserCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(v.partial(v.object({ environmentId: v.pipe(v.number(), v.integer()) })))
    .output(v.array(PortainerUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UsersUserCreatePayloadSchema)
    .output(PortainerUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PortainerUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        NewPassword: v.pipe(v.string(), v.metadata({ examples: ['asfj2emv'] })),
        Password: v.pipe(v.string(), v.metadata({ examples: ['cg9Wgky3'] })),
        Role: v.pipe(
          v.union([v.literal(1), v.literal(2)]),
          v.description('User role (1 for administrator account and 2 for regular account)'),
          v.metadata({ examples: [2] }),
        ),
        Theme: v.optional(UsersThemePayloadSchema),
        UseCache: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        Username: v.pipe(v.string(), v.metadata({ examples: ['bob'] })),
      }),
    )
    .output(PortainerUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdEffectiveAccess: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UsersEffectiveAccessEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdHelmRepositories: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UsersHelmUserRepositoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdHelmRepositories: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), url: v.optional(v.string()) }))
    .output(PortainerHelmUserRepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdHelmRepositoriesRepositoryID: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        repositoryID: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdMemberships: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PortainerTeamMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdPasswd: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        NewPassword: v.pipe(
          v.string(),
          v.description('New Password'),
          v.metadata({ examples: ['new_passwd'] }),
        ),
        Password: v.pipe(
          v.string(),
          v.description('Current Password'),
          v.metadata({ examples: ['passwd'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTokens: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PortainerAPIKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdTokens: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.pipe(v.string(), v.metadata({ examples: ['github-api-key'] })),
        password: v.pipe(v.string(), v.metadata({ examples: ['password'] })),
      }),
    )
    .output(UsersAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdTokensKeyID: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), keyID: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersAdminCheck: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersAdminInit: t.procedure
    .input(UsersAdminInitPayloadSchema)
    .output(PortainerUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure.output(PortainerUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
