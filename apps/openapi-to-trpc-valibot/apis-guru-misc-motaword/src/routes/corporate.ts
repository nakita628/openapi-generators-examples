import { initTRPC, TRPCError } from '@trpc/server'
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
  getCorporate: t.procedure.output(CorporateAccountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCorporatePermissions: t.procedure.output(PermissionListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCorporateUserGroups: t.procedure.output(UserGroupListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCorporateUserGroups: t.procedure
    .input(UserGroupSchema)
    .output(UserGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateUsers: t.procedure.output(UserListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCorporateUsers: t.procedure
    .input(UserUpdateContentSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
