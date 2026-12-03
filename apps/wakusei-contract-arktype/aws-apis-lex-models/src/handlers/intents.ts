import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIntentsNameVersions = os.postIntentsNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIntentsName = os.deleteIntentsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntentsNameVersionsVersion = os.getIntentsNameVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteIntentsNameVersionsVersion = os.deleteIntentsNameVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntentsNameVersions = os.getIntentsNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntents = os.getIntents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIntentsNameVersionsLATEST = os.putIntentsNameVersionsLATEST.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
