import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          numItems: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          pageNumber: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          sortType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerSitePvtRolesListPaged: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          numItems: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          pageNumber: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id'))),
          sortType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRolesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseManagerUsers: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of user' })),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of user' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of user' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of user' })),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of user' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of user' })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseManagerUsersUserIdRoles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID of role' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of role' })),
          }),
        ).annotate({ description: 'Array of role objects' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLicenseManagerUsersUserIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          body: Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
            description: 'Array containing IDs of the roles',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLicenseManagerUsersUserIdRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, roleId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVlmAccount: t.procedure
    .output(Schema.toStandardSchemaV1(AccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVlmAccountStores: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(StoreItemsSchema).annotate({ description: 'Array of store objects' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVlmAppkeys: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(GetappkeysfromaccountSchema).annotate({
          description: 'Array of AppKeys object',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVlmAppkeys: t.procedure
    .input(Schema.toStandardSchemaV1(CreatenewappkeyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatenewappkeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiVlmAppkeysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          isActive: Schema.Boolean.annotate({
            description: 'If the application key should be active or inactive',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
