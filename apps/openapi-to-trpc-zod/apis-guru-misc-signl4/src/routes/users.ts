import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  UserDutyInfoSchema,
  UserImageSchema,
  UserInfoSchema,
  UserSetupProgressSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure.output(z.array(UserInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdChangePassword: t.procedure
    .input(
      z.object({
        userId: z.string(),
        currentPassword: z.string().nullable().exactOptional(),
        newPassword: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdCheckPermissions: t.procedure
    .input(
      z.object({
        userId: z.string(),
        teamId: z.string().exactOptional(),
        items: z.array(z.string()).nullable().exactOptional(),
      }),
    )
    .output(UserImageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdDutyStatus: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserDutyInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImage: t.procedure
    .input(
      z.object({
        userId: z.string(),
        height: z.int32().exactOptional(),
        width: z.int32().exactOptional(),
      }),
    )
    .output(UserImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImage: t.procedure.input(z.object({ userId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersUserIdProfile: t.procedure
    .input(z.object({ userId: z.string(), name: z.string().nullable().exactOptional() }))
    .output(UserInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPunchIn: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserDutyInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPunchInAsManager: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserDutyInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPunchOut: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserDutyInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSetupProgress: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserSetupProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
