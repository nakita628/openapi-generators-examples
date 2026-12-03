import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMatchMatchKey = os.getMatchMatchKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMatchMatchKeySimple = os.getMatchMatchKeySimple.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMatchMatchKeyTimeseries = os.getMatchMatchKeyTimeseries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMatchMatchKeyZebraMotionworks = os.getMatchMatchKeyZebraMotionworks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
