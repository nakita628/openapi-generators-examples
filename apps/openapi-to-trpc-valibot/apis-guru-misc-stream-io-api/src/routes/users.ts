import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeactivateUserRequestSchema,
  DeactivateUserResponseSchema,
  DeactivateUsersRequestSchema,
  DeactivateUsersResponseSchema,
  DeleteUserResponseSchema,
  DeleteUsersRequestSchema,
  DeleteUsersResponseSchema,
  ExportUserResponseSchema,
  ReactivateUserRequestSchema,
  ReactivateUserResponseSchema,
  ReactivateUsersRequestSchema,
  ReactivateUsersResponseSchema,
  ResponseSchema,
  RestoreUsersRequestSchema,
  SendUserCustomEventRequestSchema,
  UpdateUserPartialRequestSchema,
  UpdateUsersRequestSchema,
  UpdateUsersResponseSchema,
  UsersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure.output(UsersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsers: t.procedure
    .input(UpdateUsersRequestSchema)
    .output(UpdateUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsers: t.procedure
    .input(UpdateUserPartialRequestSchema)
    .output(UpdateUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersDeactivate: t.procedure
    .input(DeactivateUsersRequestSchema)
    .output(DeactivateUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersDelete: t.procedure
    .input(DeleteUsersRequestSchema)
    .output(DeleteUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersReactivate: t.procedure
    .input(ReactivateUsersRequestSchema)
    .output(ReactivateUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersRestore: t.procedure
    .input(RestoreUsersRequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure.output(DeleteUserResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserIdDeactivate: t.procedure
    .input(DeactivateUserRequestSchema)
    .output(DeactivateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdEvent: t.procedure
    .input(SendUserCustomEventRequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdExport: t.procedure.output(ExportUserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserIdReactivate: t.procedure
    .input(ReactivateUserRequestSchema)
    .output(ReactivateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
