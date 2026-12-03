import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  UserDutyInfoSchema,
  UserImageSchema,
  UserInfoSchema,
  UserSetupProgressSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure.output(v.array(UserInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdChangePassword: t.procedure
    .input(
      v.object({
        userId: v.string(),
        currentPassword: v.optional(v.nullable(v.string())),
        newPassword: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdCheckPermissions: t.procedure
    .input(
      v.object({
        userId: v.string(),
        teamId: v.optional(v.string()),
        items: v.optional(v.nullable(v.array(v.string()))),
      }),
    )
    .output(UserImageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdDutyStatus: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserDutyInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImage: t.procedure
    .input(
      v.object({
        userId: v.string(),
        height: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        width: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(UserImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImage: t.procedure.input(v.object({ userId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersUserIdProfile: t.procedure
    .input(v.object({ userId: v.string(), name: v.optional(v.nullable(v.string())) }))
    .output(UserInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPunchIn: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserDutyInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPunchInAsManager: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserDutyInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPunchOut: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserDutyInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSetupProgress: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserSetupProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
