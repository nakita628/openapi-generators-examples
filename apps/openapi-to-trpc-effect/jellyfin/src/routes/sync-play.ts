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
  getSyncPlayId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GroupInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayBuffering: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BufferRequestDtoSchema.annotate({ description: 'Class BufferRequestDto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayJoin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        JoinGroupRequestDtoSchema.annotate({ description: 'Class JoinGroupRequestDto.' }),
      ),
    )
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
    .input(
      Schema.toStandardSchemaV1(
        MovePlaylistItemRequestDtoSchema.annotate({
          description: 'Class MovePlaylistItemRequestDto.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayNew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        NewGroupRequestDtoSchema.annotate({ description: 'Class NewGroupRequestDto.' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupInfoDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayNextItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        NextItemRequestDtoSchema.annotate({ description: 'Class NextItemRequestDto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayPause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncPlayPing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PingRequestDtoSchema.annotate({ description: 'Class PingRequestDto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayPreviousItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PreviousItemRequestDtoSchema.annotate({ description: 'Class PreviousItemRequestDto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        QueueRequestDtoSchema.annotate({ description: 'Class QueueRequestDto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayReady: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        ReadyRequestDtoSchema.annotate({ description: 'Class ReadyRequest.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayRemoveFromPlaylist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        RemoveFromPlaylistRequestDtoSchema.annotate({
          description: 'Class RemoveFromPlaylistRequestDto.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        SeekRequestDtoSchema.annotate({ description: 'Class SeekRequestDto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetIgnoreWait: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        IgnoreWaitRequestDtoSchema.annotate({ description: 'Class IgnoreWaitRequestDto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetNewQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PlayRequestDtoSchema.annotate({ description: 'Class PlayRequestDto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetPlaylistItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        SetPlaylistItemRequestDtoSchema.annotate({
          description: 'Class SetPlaylistItemRequestDto.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetRepeatMode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        SetRepeatModeRequestDtoSchema.annotate({ description: 'Class SetRepeatModeRequestDto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetShuffleMode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        SetShuffleModeRequestDtoSchema.annotate({ description: 'Class SetShuffleModeRequestDto.' }),
      ),
    )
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
