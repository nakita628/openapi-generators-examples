import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOutposts = os.getOutposts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOutposts = os.postOutposts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsOutpostId = os.getOutpostsOutpostId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOutpostsOutpostId = os.deleteOutpostsOutpostId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOutpostsOutpostId = os.patchOutpostsOutpostId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsOutpostIdInstanceTypes = os.getOutpostsOutpostIdInstanceTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOutpostsOutpostIdAssets = os.getOutpostsOutpostIdAssets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
