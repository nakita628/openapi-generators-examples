import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        numItems: v.optional(v.pipe(v.number(), v.integer()), 10),
        pageNumber: v.optional(v.pipe(v.number(), v.integer()), 1),
        sort: v.optional(v.string(), 'name'),
        sortType: v.optional(v.string(), 'ASC'),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerSitePvtRolesListPaged: t.procedure
    .input(
      v.object({
        numItems: v.optional(v.pipe(v.number(), v.integer()), 10),
        pageNumber: v.optional(v.pipe(v.number(), v.integer()), 1),
        sort: v.optional(v.string(), 'id'),
        sortType: v.optional(v.string(), 'ASC'),
      }),
    )
    .output(ListRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseManagerUsers: t.procedure
    .input(CreateUserRequestSchema)
    .output(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.description('Email of user')),
          id: v.pipe(v.string(), v.description('ID of user')),
          name: v.pipe(v.string(), v.description('Name of user')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.description('Email of user')),
          id: v.pipe(v.string(), v.description('ID of user')),
          name: v.pipe(v.string(), v.description('Name of user')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerUsersUserIdRoles: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('ID of role'),
              ),
              name: v.pipe(v.string(), v.description('Name of role')),
            }),
          ),
        ),
        v.description('Array of role objects'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLicenseManagerUsersUserIdRoles: t.procedure
    .input(
      v.object({
        userId: v.string(),
        body: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description('Array containing IDs of the roles'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLicenseManagerUsersUserIdRolesRoleId: t.procedure
    .input(v.object({ userId: v.string(), roleId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVlmAccount: t.procedure.output(AccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVlmAccountStores: t.procedure
    .output(v.pipe(v.array(StoreItemsSchema), v.description('Array of store objects')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVlmAppkeys: t.procedure
    .output(v.pipe(v.array(GetappkeysfromaccountSchema), v.description('Array of AppKeys object')))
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
      v.object({
        id: v.string(),
        isActive: v.pipe(
          v.boolean(),
          v.description('If the application key should be active or inactive'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
