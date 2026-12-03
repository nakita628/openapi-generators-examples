import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnalystRatingsLight = os.getAnalystRatingsLight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalystRatingsUsEquities = os.getAnalystRatingsUsEquities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
