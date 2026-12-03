import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSyncPlayId = os.getSyncPlayId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayBuffering = os.postSyncPlayBuffering.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayJoin = os.postSyncPlayJoin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayLeave = os.postSyncPlayLeave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSyncPlayList = os.getSyncPlayList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayMovePlaylistItem = os.postSyncPlayMovePlaylistItem.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSyncPlayNew = os.postSyncPlayNew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayNextItem = os.postSyncPlayNextItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayPause = os.postSyncPlayPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayPing = os.postSyncPlayPing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayPreviousItem = os.postSyncPlayPreviousItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayQueue = os.postSyncPlayQueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayReady = os.postSyncPlayReady.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayRemoveFromPlaylist = os.postSyncPlayRemoveFromPlaylist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSyncPlaySeek = os.postSyncPlaySeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlaySetIgnoreWait = os.postSyncPlaySetIgnoreWait.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSyncPlaySetNewQueue = os.postSyncPlaySetNewQueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlaySetPlaylistItem = os.postSyncPlaySetPlaylistItem.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSyncPlaySetRepeatMode = os.postSyncPlaySetRepeatMode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSyncPlaySetShuffleMode = os.postSyncPlaySetShuffleMode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSyncPlayStop = os.postSyncPlayStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncPlayUnpause = os.postSyncPlayUnpause.handler(async ({ input }) => { throw new Error('Not implemented') })
