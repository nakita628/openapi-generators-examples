import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(UsersInfoRequestSchema)
    .output(UsersInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPing: t.procedure
    .input(UsersPingRequestSchema)
    .output(UsersPingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPing2: t.procedure
    .input(UsersPing2RequestSchema)
    .output(UsersPing2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSenders: t.procedure
    .input(UsersSendersRequestSchema)
    .output(UsersSendersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
