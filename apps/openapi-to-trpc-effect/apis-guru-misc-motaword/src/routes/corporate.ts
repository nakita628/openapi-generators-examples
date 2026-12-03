import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CorporateAccountSchema,
  PermissionListSchema,
  UserGroupListSchema,
  UserGroupSchema,
  UserListSchema,
  UserSchema,
  UserUpdateContentSchema,
} from '../components'

const t = initTRPC.create()

export const corporateRouter = t.router({
  getCorporate: t.procedure.output(Schema.toStandardSchemaV1(CorporateAccountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCorporatePermissions: t.procedure
    .output(Schema.toStandardSchemaV1(PermissionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateUserGroups: t.procedure
    .output(Schema.toStandardSchemaV1(UserGroupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateUserGroups: t.procedure
    .input(Schema.toStandardSchemaV1(UserGroupSchema))
    .output(Schema.toStandardSchemaV1(UserGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateUsers: t.procedure.output(Schema.toStandardSchemaV1(UserListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCorporateUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserUpdateContentSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
