import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(UpdateTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserDeviceQuit: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceQuitRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserOnlinestatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['user1', 'user2', 'user3']] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OnlineStatusResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSystemuids: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['system', 'admin', 'bot']] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSystemuidsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(SystemUidsRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSystemuidsRemove: t.procedure
    .input(Schema.toStandardSchemaV1(SystemUidsRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSystemuidsAddToCache: t.procedure
    .input(Schema.toStandardSchemaV1(SystemUidsRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSystemuidsRemoveFromCache: t.procedure
    .input(Schema.toStandardSchemaV1(SystemUidsRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUpdatePluginNo: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePluginNoRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
