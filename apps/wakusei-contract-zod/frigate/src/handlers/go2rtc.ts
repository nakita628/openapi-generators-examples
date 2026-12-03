import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGo2rtcStreams = os.getGo2rtcStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGo2rtcStreamsStreamName = os.getGo2rtcStreamsStreamName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putGo2rtcStreamsStreamName = os.putGo2rtcStreamsStreamName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteGo2rtcStreamsStreamName = os.deleteGo2rtcStreamsStreamName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGo2rtcStreamsStreamNameBitrate = os.getGo2rtcStreamsStreamNameBitrate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
