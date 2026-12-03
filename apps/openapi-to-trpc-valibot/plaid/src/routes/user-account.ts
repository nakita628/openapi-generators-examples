import { initTRPC, TRPCError } from '@trpc/server'
import {
  UserAccountSessionEventSendRequestSchema,
  UserAccountSessionEventSendResponseSchema,
  UserAccountSessionGetRequestSchema,
  UserAccountSessionGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userAccountRouter = t.router({
  postUserAccountSessionGet: t.procedure
    .input(UserAccountSessionGetRequestSchema)
    .output(UserAccountSessionGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountSessionEventSend: t.procedure
    .input(UserAccountSessionEventSendRequestSchema)
    .output(UserAccountSessionEventSendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
