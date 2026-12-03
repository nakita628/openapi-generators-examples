import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UsersInfoRequestSchema,
  UsersInfoResponseSchema,
  UsersPing2RequestSchema,
  UsersPing2ResponseSchema,
  UsersPingRequestSchema,
  UsersPingResponseSchema,
  UsersSendersRequestSchema,
  UsersSendersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsersInfo: t.procedure
    .input(Schema.toStandardSchemaV1(UsersInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(UsersInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPing: t.procedure
    .input(Schema.toStandardSchemaV1(UsersPingRequestSchema))
    .output(Schema.toStandardSchemaV1(UsersPingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPing2: t.procedure
    .input(Schema.toStandardSchemaV1(UsersPing2RequestSchema))
    .output(Schema.toStandardSchemaV1(UsersPing2ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSenders: t.procedure
    .input(Schema.toStandardSchemaV1(UsersSendersRequestSchema))
    .output(Schema.toStandardSchemaV1(UsersSendersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
