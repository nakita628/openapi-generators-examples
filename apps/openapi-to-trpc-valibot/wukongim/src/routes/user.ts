import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeviceQuitRequestSchema,
  OnlineStatusResponseSchema,
  SuccessResponseSchema,
  SystemUidsRequestSchema,
  UpdatePluginNoRequestSchema,
  UpdateTokenRequestSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUserToken: t.procedure
    .input(UpdateTokenRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserDeviceQuit: t.procedure
    .input(DeviceQuitRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserOnlinestatus: t.procedure
    .input(v.pipe(v.array(v.string()), v.metadata({ examples: [['user1', 'user2', 'user3']] })))
    .output(v.array(OnlineStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSystemuids: t.procedure
    .output(v.pipe(v.array(v.string()), v.metadata({ examples: [['system', 'admin', 'bot']] })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSystemuidsAdd: t.procedure
    .input(SystemUidsRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSystemuidsRemove: t.procedure
    .input(SystemUidsRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSystemuidsAddToCache: t.procedure
    .input(SystemUidsRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSystemuidsRemoveFromCache: t.procedure
    .input(SystemUidsRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUpdatePluginNo: t.procedure
    .input(UpdatePluginNoRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
