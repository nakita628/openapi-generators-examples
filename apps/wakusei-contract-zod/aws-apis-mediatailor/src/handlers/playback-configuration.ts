import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlaybackConfigurationName = os.getPlaybackConfigurationName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePlaybackConfigurationName = os.deletePlaybackConfigurationName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPlaybackConfiguration = os.putPlaybackConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
