import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UserAccountSessionEventSendRequestSchema,
  UserAccountSessionEventSendResponseSchema,
  UserAccountSessionGetRequestSchema,
  UserAccountSessionGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userAccountRouter = t.router({
  postUserAccountSessionGet: t.procedure
    .input(Schema.toStandardSchemaV1(UserAccountSessionGetRequestSchema))
    .output(Schema.toStandardSchemaV1(UserAccountSessionGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountSessionEventSend: t.procedure
    .input(Schema.toStandardSchemaV1(UserAccountSessionEventSendRequestSchema))
    .output(Schema.toStandardSchemaV1(UserAccountSessionEventSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
