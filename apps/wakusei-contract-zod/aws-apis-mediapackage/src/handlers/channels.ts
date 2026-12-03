import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putChannelsIdConfigureLogs = os.putChannelsIdConfigureLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannels = os.getChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannels = os.postChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsId = os.getChannelsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChannelsId = os.putChannelsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChannelsId = os.deleteChannelsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChannelsIdCredentials = os.putChannelsIdCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChannelsIdIngestEndpointsIngestEndpointIdCredentials =
  os.putChannelsIdIngestEndpointsIngestEndpointIdCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
