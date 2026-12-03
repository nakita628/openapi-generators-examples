import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BufferRequestDtoSchema,
  GroupInfoDtoSchema,
  IgnoreWaitRequestDtoSchema,
  JoinGroupRequestDtoSchema,
  MovePlaylistItemRequestDtoSchema,
  NewGroupRequestDtoSchema,
  NextItemRequestDtoSchema,
  PingRequestDtoSchema,
  PlayRequestDtoSchema,
  PreviousItemRequestDtoSchema,
  QueueRequestDtoSchema,
  ReadyRequestDtoSchema,
  RemoveFromPlaylistRequestDtoSchema,
  SeekRequestDtoSchema,
  SetPlaylistItemRequestDtoSchema,
  SetRepeatModeRequestDtoSchema,
  SetShuffleModeRequestDtoSchema,
} from '../components'

const t = initTRPC.create()

export const SyncPlayRouter = t.router({
  getSyncPlayId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GroupInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayBuffering: t.procedure
    .input(BufferRequestDtoSchema.meta({ description: 'Class BufferRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayJoin: t.procedure
    .input(JoinGroupRequestDtoSchema.meta({ description: 'Class JoinGroupRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayLeave: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSyncPlayList: t.procedure.output(z.array(GroupInfoDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncPlayMovePlaylistItem: t.procedure
    .input(
      MovePlaylistItemRequestDtoSchema.meta({ description: 'Class MovePlaylistItemRequestDto.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayNew: t.procedure
    .input(NewGroupRequestDtoSchema.meta({ description: 'Class NewGroupRequestDto.' }))
    .output(GroupInfoDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayNextItem: t.procedure
    .input(NextItemRequestDtoSchema.meta({ description: 'Class NextItemRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayPause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncPlayPing: t.procedure
    .input(PingRequestDtoSchema.meta({ description: 'Class PingRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayPreviousItem: t.procedure
    .input(PreviousItemRequestDtoSchema.meta({ description: 'Class PreviousItemRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayQueue: t.procedure
    .input(QueueRequestDtoSchema.meta({ description: 'Class QueueRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayReady: t.procedure
    .input(ReadyRequestDtoSchema.meta({ description: 'Class ReadyRequest.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayRemoveFromPlaylist: t.procedure
    .input(
      RemoveFromPlaylistRequestDtoSchema.meta({
        description: 'Class RemoveFromPlaylistRequestDto.',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySeek: t.procedure
    .input(SeekRequestDtoSchema.meta({ description: 'Class SeekRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetIgnoreWait: t.procedure
    .input(IgnoreWaitRequestDtoSchema.meta({ description: 'Class IgnoreWaitRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetNewQueue: t.procedure
    .input(PlayRequestDtoSchema.meta({ description: 'Class PlayRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetPlaylistItem: t.procedure
    .input(
      SetPlaylistItemRequestDtoSchema.meta({ description: 'Class SetPlaylistItemRequestDto.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetRepeatMode: t.procedure
    .input(SetRepeatModeRequestDtoSchema.meta({ description: 'Class SetRepeatModeRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetShuffleMode: t.procedure
    .input(SetShuffleModeRequestDtoSchema.meta({ description: 'Class SetShuffleModeRequestDto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayStop: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncPlayUnpause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
