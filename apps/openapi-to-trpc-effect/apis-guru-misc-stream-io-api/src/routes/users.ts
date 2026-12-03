import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getUsers: t.procedure.output(Schema.toStandardSchemaV1(UsersResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserPartialRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(DeactivateUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(DeactivateUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersReactivate: t.procedure
    .input(Schema.toStandardSchemaV1(ReactivateUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(ReactivateUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersRestore: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .output(Schema.toStandardSchemaV1(DeleteUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(DeactivateUserRequestSchema))
    .output(Schema.toStandardSchemaV1(DeactivateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdEvent: t.procedure
    .input(Schema.toStandardSchemaV1(SendUserCustomEventRequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdExport: t.procedure
    .output(Schema.toStandardSchemaV1(ExportUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdReactivate: t.procedure
    .input(Schema.toStandardSchemaV1(ReactivateUserRequestSchema))
    .output(Schema.toStandardSchemaV1(ReactivateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
