import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  postSyncPlayBuffering: t.procedure
    .input(Schema.toStandardSchemaV1(BufferRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayJoin: t.procedure
    .input(Schema.toStandardSchemaV1(JoinGroupRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayLeave: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSyncPlayList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupInfoDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayMovePlaylistItem: t.procedure
    .input(Schema.toStandardSchemaV1(MovePlaylistItemRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayNew: t.procedure
    .input(Schema.toStandardSchemaV1(NewGroupRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayNextItem: t.procedure
    .input(Schema.toStandardSchemaV1(NextItemRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayPause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncPlayPing: t.procedure
    .input(Schema.toStandardSchemaV1(PingRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayPreviousItem: t.procedure
    .input(Schema.toStandardSchemaV1(PreviousItemRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayQueue: t.procedure
    .input(Schema.toStandardSchemaV1(QueueRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayReady: t.procedure
    .input(Schema.toStandardSchemaV1(ReadyRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayRemoveFromPlaylist: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveFromPlaylistRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySeek: t.procedure
    .input(Schema.toStandardSchemaV1(SeekRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetIgnoreWait: t.procedure
    .input(Schema.toStandardSchemaV1(IgnoreWaitRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetNewQueue: t.procedure
    .input(Schema.toStandardSchemaV1(PlayRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetPlaylistItem: t.procedure
    .input(Schema.toStandardSchemaV1(SetPlaylistItemRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetRepeatMode: t.procedure
    .input(Schema.toStandardSchemaV1(SetRepeatModeRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetShuffleMode: t.procedure
    .input(Schema.toStandardSchemaV1(SetShuffleModeRequestDtoSchema))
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
