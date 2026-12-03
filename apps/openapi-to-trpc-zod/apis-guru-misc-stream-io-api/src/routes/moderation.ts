import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(BanRequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationBan: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postModerationFlag: t.procedure
    .input(FlagRequestSchema)
    .output(FlagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationFlagsMessage: t.procedure.output(QueryMessageFlagsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postModerationMute: t.procedure
    .input(MuteUserRequestSchema)
    .output(MuteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationMuteChannel: t.procedure
    .input(MuteChannelRequestSchema)
    .output(MuteChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationUnflag: t.procedure
    .input(FlagRequestSchema)
    .output(FlagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationUnmute: t.procedure
    .input(UnmuteUserRequestSchema)
    .output(UnmuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationUnmuteChannel: t.procedure
    .input(UnmuteChannelRequestSchema)
    .output(UnmuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
