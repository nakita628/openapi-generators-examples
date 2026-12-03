import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GroupInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayBuffering: t.procedure
    .input(v.pipe(BufferRequestDtoSchema, v.description('Class BufferRequestDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayJoin: t.procedure
    .input(v.pipe(JoinGroupRequestDtoSchema, v.description('Class JoinGroupRequestDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayLeave: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSyncPlayList: t.procedure.output(v.array(GroupInfoDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncPlayMovePlaylistItem: t.procedure
    .input(
      v.pipe(MovePlaylistItemRequestDtoSchema, v.description('Class MovePlaylistItemRequestDto.')),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayNew: t.procedure
    .input(v.pipe(NewGroupRequestDtoSchema, v.description('Class NewGroupRequestDto.')))
    .output(GroupInfoDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayNextItem: t.procedure
    .input(v.pipe(NextItemRequestDtoSchema, v.description('Class NextItemRequestDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayPause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncPlayPing: t.procedure
    .input(v.pipe(PingRequestDtoSchema, v.description('Class PingRequestDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayPreviousItem: t.procedure
    .input(v.pipe(PreviousItemRequestDtoSchema, v.description('Class PreviousItemRequestDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayQueue: t.procedure
    .input(v.pipe(QueueRequestDtoSchema, v.description('Class QueueRequestDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayReady: t.procedure
    .input(v.pipe(ReadyRequestDtoSchema, v.description('Class ReadyRequest.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayRemoveFromPlaylist: t.procedure
    .input(
      v.pipe(
        RemoveFromPlaylistRequestDtoSchema,
        v.description('Class RemoveFromPlaylistRequestDto.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySeek: t.procedure
    .input(v.pipe(SeekRequestDtoSchema, v.description('Class SeekRequestDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetIgnoreWait: t.procedure
    .input(v.pipe(IgnoreWaitRequestDtoSchema, v.description('Class IgnoreWaitRequestDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetNewQueue: t.procedure
    .input(v.pipe(PlayRequestDtoSchema, v.description('Class PlayRequestDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetPlaylistItem: t.procedure
    .input(
      v.pipe(SetPlaylistItemRequestDtoSchema, v.description('Class SetPlaylistItemRequestDto.')),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetRepeatMode: t.procedure
    .input(v.pipe(SetRepeatModeRequestDtoSchema, v.description('Class SetRepeatModeRequestDto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetShuffleMode: t.procedure
    .input(v.pipe(SetShuffleModeRequestDtoSchema, v.description('Class SetShuffleModeRequestDto.')))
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
