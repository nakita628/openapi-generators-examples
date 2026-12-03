import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BanRequestSchema,
  FlagRequestSchema,
  FlagResponseSchema,
  MuteChannelRequestSchema,
  MuteChannelResponseSchema,
  MuteUserRequestSchema,
  MuteUserResponseSchema,
  QueryMessageFlagsResponseSchema,
  ResponseSchema,
  UnmuteChannelRequestSchema,
  UnmuteResponseSchema,
  UnmuteUserRequestSchema,
} from '../components'

const t = initTRPC.create()

export const moderationRouter = t.router({
  postModerationBan: t.procedure
    .input(Schema.toStandardSchemaV1(BanRequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationBan: t.procedure
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationFlag: t.procedure
    .input(Schema.toStandardSchemaV1(FlagRequestSchema))
    .output(Schema.toStandardSchemaV1(FlagResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationFlagsMessage: t.procedure
    .output(Schema.toStandardSchemaV1(QueryMessageFlagsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationMute: t.procedure
    .input(Schema.toStandardSchemaV1(MuteUserRequestSchema))
    .output(Schema.toStandardSchemaV1(MuteUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationMuteChannel: t.procedure
    .input(Schema.toStandardSchemaV1(MuteChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(MuteChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationUnflag: t.procedure
    .input(Schema.toStandardSchemaV1(FlagRequestSchema))
    .output(Schema.toStandardSchemaV1(FlagResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationUnmute: t.procedure
    .input(Schema.toStandardSchemaV1(UnmuteUserRequestSchema))
    .output(Schema.toStandardSchemaV1(UnmuteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationUnmuteChannel: t.procedure
    .input(Schema.toStandardSchemaV1(UnmuteChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(UnmuteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
