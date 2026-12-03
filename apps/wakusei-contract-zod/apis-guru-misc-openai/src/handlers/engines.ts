import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEngines = os.getEngines.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnginesEngineId = os.getEnginesEngineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnginesEngineIdSearch = os.postEnginesEngineIdSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
