import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLiveStreams = os.getLiveStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLiveStreams = os.postLiveStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLiveStreamsLiveStreamId = os.getLiveStreamsLiveStreamId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLiveStreamsLiveStreamId = os.deleteLiveStreamsLiveStreamId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchLiveStreamsLiveStreamId = os.patchLiveStreamsLiveStreamId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLiveStreamsLiveStreamIdThumbnail = os.postLiveStreamsLiveStreamIdThumbnail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLiveStreamsLiveStreamIdThumbnail =
  os.deleteLiveStreamsLiveStreamIdThumbnail.handler(async ({ input }) => { throw new Error('Not implemented') })
