import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAudioItemIdHlsSegmentIdStreamAac = os.getAudioItemIdHlsSegmentIdStreamAac.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAudioItemIdHlsSegmentIdStreamMp3 = os.getAudioItemIdHlsSegmentIdStreamMp3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAudioItemIdHls1PlaylistIdSegmentIdContainer =
  os.getAudioItemIdHls1PlaylistIdSegmentIdContainer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAudioItemIdMainM3u8 = os.getAudioItemIdMainM3u8.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAudioItemIdMasterM3u8 = os.getAudioItemIdMasterM3u8.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAudioItemIdStream = os.getAudioItemIdStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAudioItemIdStreamContainer = os.getAudioItemIdStreamContainer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAudioItemIdUniversal = os.getAudioItemIdUniversal.handler(async ({ input }) => { throw new Error('Not implemented') })
