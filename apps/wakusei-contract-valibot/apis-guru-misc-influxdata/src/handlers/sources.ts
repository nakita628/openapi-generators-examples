import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSources = os.getSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSources = os.postSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSourcesSourceID = os.getSourcesSourceID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSourcesSourceID = os.deleteSourcesSourceID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSourcesSourceID = os.patchSourcesSourceID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSourcesSourceIDBuckets = os.getSourcesSourceIDBuckets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSourcesSourceIDHealth = os.getSourcesSourceIDHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
