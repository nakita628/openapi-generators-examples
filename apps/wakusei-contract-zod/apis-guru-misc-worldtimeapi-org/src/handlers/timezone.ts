import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTimezone = os.getTimezone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimezoneArea = os.getTimezoneArea.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimezoneAreaTxt = os.getTimezoneAreaTxt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimezoneAreaLocation = os.getTimezoneAreaLocation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimezoneAreaLocationTxt = os.getTimezoneAreaLocationTxt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTimezoneAreaLocationRegion = os.getTimezoneAreaLocationRegion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTimezoneAreaLocationRegionTxt = os.getTimezoneAreaLocationRegionTxt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
