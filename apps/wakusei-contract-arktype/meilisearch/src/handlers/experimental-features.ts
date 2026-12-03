import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExperimentalFeatures = os.getExperimentalFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchExperimentalFeatures = os.patchExperimentalFeatures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
