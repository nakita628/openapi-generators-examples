import { os } from '@orpc/server'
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

export const getSyncPlayId = os
  .route({
    method: 'GET',
    path: '/SyncPlay/{id}',
    tags: ['SyncPlay'],
    summary: 'Gets a SyncPlay group by id.',
    successDescription: 'Group returned.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(GroupInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayBuffering = os
  .route({
    method: 'POST',
    path: '/SyncPlay/Buffering',
    tags: ['SyncPlay'],
    summary: 'Notify SyncPlay group that member is buffering.',
    successStatus: 204,
    successDescription: 'Group state update sent to all group members.',
  })
  .input(BufferRequestDtoSchema.meta({ description: 'Class BufferRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayJoin = os
  .route({
    method: 'POST',
    path: '/SyncPlay/Join',
    tags: ['SyncPlay'],
    summary: 'Join an existing SyncPlay group.',
    successStatus: 204,
    successDescription: 'Group join successful.',
  })
  .input(JoinGroupRequestDtoSchema.meta({ description: 'Class JoinGroupRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayLeave = os
  .route({
    method: 'POST',
    path: '/SyncPlay/Leave',
    tags: ['SyncPlay'],
    summary: 'Leave the joined SyncPlay group.',
    successStatus: 204,
    successDescription: 'Group leave successful.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncPlayList = os
  .route({
    method: 'GET',
    path: '/SyncPlay/List',
    tags: ['SyncPlay'],
    summary: 'Gets all SyncPlay groups.',
    successDescription: 'Groups returned.',
  })
  .output(z.array(GroupInfoDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayMovePlaylistItem = os
  .route({
    method: 'POST',
    path: '/SyncPlay/MovePlaylistItem',
    tags: ['SyncPlay'],
    summary: 'Request to move an item in the playlist in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Queue update sent to all group members.',
  })
  .input(
    MovePlaylistItemRequestDtoSchema.meta({ description: 'Class MovePlaylistItemRequestDto.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayNew = os
  .route({
    method: 'POST',
    path: '/SyncPlay/New',
    tags: ['SyncPlay'],
    summary: 'Create a new SyncPlay group.',
  })
  .input(NewGroupRequestDtoSchema.meta({ description: 'Class NewGroupRequestDto.' }))
  .output(GroupInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayNextItem = os
  .route({
    method: 'POST',
    path: '/SyncPlay/NextItem',
    tags: ['SyncPlay'],
    summary: 'Request next item in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Next item update sent to all group members.',
  })
  .input(NextItemRequestDtoSchema.meta({ description: 'Class NextItemRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayPause = os
  .route({
    method: 'POST',
    path: '/SyncPlay/Pause',
    tags: ['SyncPlay'],
    summary: 'Request pause in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Pause update sent to all group members.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayPing = os
  .route({
    method: 'POST',
    path: '/SyncPlay/Ping',
    tags: ['SyncPlay'],
    summary: 'Update session ping.',
    successStatus: 204,
    successDescription: 'Ping updated.',
  })
  .input(PingRequestDtoSchema.meta({ description: 'Class PingRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayPreviousItem = os
  .route({
    method: 'POST',
    path: '/SyncPlay/PreviousItem',
    tags: ['SyncPlay'],
    summary: 'Request previous item in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Previous item update sent to all group members.',
  })
  .input(PreviousItemRequestDtoSchema.meta({ description: 'Class PreviousItemRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayQueue = os
  .route({
    method: 'POST',
    path: '/SyncPlay/Queue',
    tags: ['SyncPlay'],
    summary: 'Request to queue items to the playlist of a SyncPlay group.',
    successStatus: 204,
    successDescription: 'Queue update sent to all group members.',
  })
  .input(QueueRequestDtoSchema.meta({ description: 'Class QueueRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayReady = os
  .route({
    method: 'POST',
    path: '/SyncPlay/Ready',
    tags: ['SyncPlay'],
    summary: 'Notify SyncPlay group that member is ready for playback.',
    successStatus: 204,
    successDescription: 'Group state update sent to all group members.',
  })
  .input(ReadyRequestDtoSchema.meta({ description: 'Class ReadyRequest.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayRemoveFromPlaylist = os
  .route({
    method: 'POST',
    path: '/SyncPlay/RemoveFromPlaylist',
    tags: ['SyncPlay'],
    summary: 'Request to remove items from the playlist in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Queue update sent to all group members.',
  })
  .input(
    RemoveFromPlaylistRequestDtoSchema.meta({ description: 'Class RemoveFromPlaylistRequestDto.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlaySeek = os
  .route({
    method: 'POST',
    path: '/SyncPlay/Seek',
    tags: ['SyncPlay'],
    summary: 'Request seek in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Seek update sent to all group members.',
  })
  .input(SeekRequestDtoSchema.meta({ description: 'Class SeekRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlaySetIgnoreWait = os
  .route({
    method: 'POST',
    path: '/SyncPlay/SetIgnoreWait',
    tags: ['SyncPlay'],
    summary: 'Request SyncPlay group to ignore member during group-wait.',
    successStatus: 204,
    successDescription: 'Member state updated.',
  })
  .input(IgnoreWaitRequestDtoSchema.meta({ description: 'Class IgnoreWaitRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlaySetNewQueue = os
  .route({
    method: 'POST',
    path: '/SyncPlay/SetNewQueue',
    tags: ['SyncPlay'],
    summary: 'Request to set new playlist in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Queue update sent to all group members.',
  })
  .input(PlayRequestDtoSchema.meta({ description: 'Class PlayRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlaySetPlaylistItem = os
  .route({
    method: 'POST',
    path: '/SyncPlay/SetPlaylistItem',
    tags: ['SyncPlay'],
    summary: 'Request to change playlist item in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Queue update sent to all group members.',
  })
  .input(SetPlaylistItemRequestDtoSchema.meta({ description: 'Class SetPlaylistItemRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlaySetRepeatMode = os
  .route({
    method: 'POST',
    path: '/SyncPlay/SetRepeatMode',
    tags: ['SyncPlay'],
    summary: 'Request to set repeat mode in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Play queue update sent to all group members.',
  })
  .input(SetRepeatModeRequestDtoSchema.meta({ description: 'Class SetRepeatModeRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlaySetShuffleMode = os
  .route({
    method: 'POST',
    path: '/SyncPlay/SetShuffleMode',
    tags: ['SyncPlay'],
    summary: 'Request to set shuffle mode in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Play queue update sent to all group members.',
  })
  .input(SetShuffleModeRequestDtoSchema.meta({ description: 'Class SetShuffleModeRequestDto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayStop = os
  .route({
    method: 'POST',
    path: '/SyncPlay/Stop',
    tags: ['SyncPlay'],
    summary: 'Request stop in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Stop update sent to all group members.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPlayUnpause = os
  .route({
    method: 'POST',
    path: '/SyncPlay/Unpause',
    tags: ['SyncPlay'],
    summary: 'Request unpause in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Unpause update sent to all group members.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
