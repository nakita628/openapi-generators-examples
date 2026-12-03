import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdclients = os.getAdclients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdclientsAdClientIdAdunits = os.getAdclientsAdClientIdAdunits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdclientsAdClientIdAdunitsAdUnitId =
  os.getAdclientsAdClientIdAdunitsAdUnitId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdclientsAdClientIdAdunitsAdUnitIdAdcode =
  os.getAdclientsAdClientIdAdunitsAdUnitIdAdcode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdclientsAdClientIdAdunitsAdUnitIdCustomchannels =
  os.getAdclientsAdClientIdAdunitsAdUnitIdCustomchannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdclientsAdClientIdCustomchannels = os.getAdclientsAdClientIdCustomchannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdclientsAdClientIdCustomchannelsCustomChannelId =
  os.getAdclientsAdClientIdCustomchannelsCustomChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits =
  os.getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdclientsAdClientIdUrlchannels = os.getAdclientsAdClientIdUrlchannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
