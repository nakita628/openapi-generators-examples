import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdclients = os.getAdclients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdclientsAdClientId = os.getAdclientsAdClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdclientsAdClientIdCustomchannels = os.getAdclientsAdClientIdCustomchannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdclientsAdClientIdCustomchannels =
  os.postAdclientsAdClientIdCustomchannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdclientsAdClientIdCustomchannels = os.putAdclientsAdClientIdCustomchannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAdclientsAdClientIdCustomchannels =
  os.patchAdclientsAdClientIdCustomchannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdclientsAdClientIdCustomchannelsCustomChannelId =
  os.getAdclientsAdClientIdCustomchannelsCustomChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdclientsAdClientIdCustomchannelsCustomChannelId =
  os.deleteAdclientsAdClientIdCustomchannelsCustomChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdclientsAdClientIdUrlchannels = os.getAdclientsAdClientIdUrlchannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdclientsAdClientIdUrlchannels = os.postAdclientsAdClientIdUrlchannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdclientsAdClientIdUrlchannelsUrlChannelId =
  os.deleteAdclientsAdClientIdUrlchannelsUrlChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
