import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ environmentId: z.int().exactOptional() }))
    .output(z.array(PortainerUserSchema))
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
    .input(z.object({ id: z.int() }))
    .output(PortainerUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        NewPassword: z.string().meta({ examples: ['asfj2emv'] }),
        Password: z.string().meta({ examples: ['cg9Wgky3'] }),
        Role: z
          .union([z.literal(1), z.literal(2)])
          .meta({
            description: 'User role (1 for administrator account and 2 for regular account)',
            examples: [2],
          }),
        Theme: UsersThemePayloadSchema.exactOptional(),
        UseCache: z.boolean().meta({ examples: [true] }),
        Username: z.string().meta({ examples: ['bob'] }),
      }),
    )
    .output(PortainerUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdEffectiveAccess: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsersEffectiveAccessEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdHelmRepositories: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UsersHelmUserRepositoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdHelmRepositories: t.procedure
    .input(z.object({ id: z.int(), url: z.string().exactOptional() }))
    .output(PortainerHelmUserRepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdHelmRepositoriesRepositoryID: t.procedure
    .input(z.object({ id: z.int(), repositoryID: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdMemberships: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PortainerTeamMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdPasswd: t.procedure
    .input(
      z.object({
        id: z.int(),
        NewPassword: z.string().meta({ description: 'New Password', examples: ['new_passwd'] }),
        Password: z.string().meta({ description: 'Current Password', examples: ['passwd'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTokens: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(PortainerAPIKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdTokens: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().meta({ examples: ['github-api-key'] }),
        password: z.string().meta({ examples: ['password'] }),
      }),
    )
    .output(UsersAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdTokensKeyID: t.procedure
    .input(z.object({ id: z.int(), keyID: z.int() }))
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
