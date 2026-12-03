import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountResponseSchema,
  CreateUserRequestSchema,
  CreatenewappkeyRequestSchema,
  CreatenewappkeyResponseSchema,
  GetappkeysfromaccountSchema,
  ListRolesResponseSchema,
  ListUsersResponseSchema,
  StoreItemsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiLicenseManagerSitePvtLoginsListPaged: t.procedure
    .input(
      z.object({
        numItems: z.int().default(10).exactOptional(),
        pageNumber: z.int().default(1).exactOptional(),
        sort: z.string().default('name').exactOptional(),
        sortType: z.string().default('ASC').exactOptional(),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerSitePvtRolesListPaged: t.procedure
    .input(
      z.object({
        numItems: z.int().default(10).exactOptional(),
        pageNumber: z.int().default(1).exactOptional(),
        sort: z.string().default('id').exactOptional(),
        sortType: z.string().default('ASC').exactOptional(),
      }),
    )
    .output(ListRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseManagerUsers: t.procedure
    .input(CreateUserRequestSchema)
    .output(
      z.object({
        email: z.string().meta({ description: 'Email of user' }).exactOptional(),
        id: z.string().meta({ description: 'ID of user' }).exactOptional(),
        name: z.string().meta({ description: 'Name of user' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(
      z.object({
        email: z.string().meta({ description: 'Email of user' }).exactOptional(),
        id: z.string().meta({ description: 'ID of user' }).exactOptional(),
        name: z.string().meta({ description: 'Name of user' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerUsersUserIdRoles: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(
      z
        .array(
          z.object({
            id: z.int32().meta({ description: 'ID of role' }).exactOptional(),
            name: z.string().meta({ description: 'Name of role' }).exactOptional(),
          }),
        )
        .meta({ description: 'Array of role objects' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLicenseManagerUsersUserIdRoles: t.procedure
    .input(
      z.object({
        userId: z.string(),
        body: z.array(z.int32()).meta({ description: 'Array containing IDs of the roles' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLicenseManagerUsersUserIdRolesRoleId: t.procedure
    .input(z.object({ userId: z.string(), roleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVlmAccount: t.procedure.output(AccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVlmAccountStores: t.procedure
    .output(z.array(StoreItemsSchema).meta({ description: 'Array of store objects' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVlmAppkeys: t.procedure
    .output(z.array(GetappkeysfromaccountSchema).meta({ description: 'Array of AppKeys object' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVlmAppkeys: t.procedure
    .input(CreatenewappkeyRequestSchema)
    .output(CreatenewappkeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiVlmAppkeysId: t.procedure
    .input(
      z.object({
        id: z.string(),
        isActive: z
          .boolean()
          .meta({ description: 'If the application key should be active or inactive' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
